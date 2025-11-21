import { createAuth0Client } from "https://cdn.jsdelivr.net/npm/@auth0/auth0-spa-js@2.1.3/dist/auth0-spa-js.production.esm.js";

let auth0Client = null;
let accessToken = null;
let isAuthenticated = false;

async function initAuth0() {
    auth0Client = await createAuth0Client({
        domain: "dev-vjmcrzpappk5l6wi.us.auth0.com",
        clientId: "dcprx7QZjwJw3OGyEXOUgribpmJfrlra",
        audience: "https://spring-zero-trust-api",
        authorizationParams: {
            redirect_uri: "http://localhost:8080/callback.html",
            audience: "https://spring-zero-trust-api"
        }
    });
    if (window.location.pathname.includes("callback.html")) {

        if (window.location.search.includes("code=")) {
            try {
                await auth0Client.handleRedirectCallback();
            } catch (e) {
                console.error("Error en callback:", e);
            }
        }

        window.location.replace("/");
        return;
    }
    isAuthenticated = await auth0Client.isAuthenticated();

    const loginBtn  = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const userInfo  = document.getElementById("userInfo");

    if (isAuthenticated) {
        loginBtn.style.display = "none";
        logoutBtn.style.display = "inline";

        const user = await auth0Client.getUser();
        userInfo.innerText = `Conectado como: ${user.email}`;

        accessToken = await auth0Client.getTokenSilently();
        console.log("TOKEN:", accessToken);

        await loadMessages();

    } else {
        loginBtn.style.display = "inline";
        logoutBtn.style.display = "none";
        userInfo.innerText = "";
    }
    loginBtn.addEventListener("click", () => {
        auth0Client.loginWithRedirect({
            authorizationParams: {
                redirect_uri: "http://localhost:8080/callback.html",
                audience: "https://spring-zero-trust-api"
            }
        });
    });
    logoutBtn.addEventListener("click", () => {
        auth0Client.logout({
            logoutParams: {
                returnTo: "http://localhost:8080"
            }
        });
    });
}

async function sendMessage() {
    const msg = document.getElementById("messageInput").value;

    if (!isAuthenticated || !accessToken) {
        alert("Debes iniciar sesión para enviar mensajes.");
        return;
    }

    await fetch("/api/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        },
        body: JSON.stringify({ message: msg })
    });

    document.getElementById("messageInput").value = "";
    await loadMessages();
}

async function loadMessages() {

    if (!isAuthenticated || !accessToken) return;

    const res = await fetch("/api/messages", {
        headers: {
            "Authorization": `Bearer ${accessToken}`
        }
    });

    const messages = await res.json();

    const list = document.getElementById("messagesList");
    list.innerHTML = "";

    messages.forEach(m => {
        const li = document.createElement("li");
        li.textContent = `${m.timestamp} | ${m.clientIp}: ${m.message}`;
        list.appendChild(li);
    });
}

initAuth0();
window.sendMessage = sendMessage;
