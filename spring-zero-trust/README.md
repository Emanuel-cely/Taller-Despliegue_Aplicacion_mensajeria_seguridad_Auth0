Cordial saludo.
# 🚀 Taller: Despliegue de Aplicación de mensajería y seguridad con Auth0

- Emanuel Orlando Cely Rincon

> 📘 **Resumen:**  
> Este proyecto consiste en crear una aplicación de mensajería usando los principios de la arquitectura zero trust donde su función es enviar un mensaje de forma confiable entre sí, almacenar los mensajes en un hashmap en memoria tipo json e implementar seguridad con auth0.

### ✅ Requisitos para realizar el proyecto
- Conocimientos en el lenguaje de programación Java y la herramienta Maven.  
- Tener cuenta en Auth0.

A continuación se explicará lo realizado:

Se crea un proyecto Java usando maven  con el siguiente comando:

- Invoke-WebRequest `
  -Uri "https://start.spring.io/starter.zip?type=maven-project&dependencies=web,security,oauth2-resource-server&groupId=edu.escuelaing.jgroups&artifactId=spring-zero-trust&name=spring-zero-trust&packageName=edu.escuelaing.jgroups&javaVersion=17" `
  -OutFile starter.zip

Se descomprime el archivo con el siguiente comando:

- Expand-Archive -Path starter.zip -DestinationPath .\spring-zero-trust

Por ultimo se ingresa al proyecto:

- cd spring-zero-trust

Se crea una aplicación JGroups donde se crea diferentes files: SecurityConfig, MessageController, TestController, MessageEntry, SpringZeroTrustApplication, callback, index,script, styles.


Se asegura que el proyecto copile con la versión 17 de Java

![alt text](image.png)

Se asegura que el proyecto compile con el siguiente comando:
- mvn clean install

![alt text](image-1.png)

Se inicializa la aplicación en este caso con el siguiente comando:
- mvn spring-boot:run

Dando como resultado de la siguiente manera donde se puede observar los mensajes:

![alt text](image-3.png)

![alt text](image-2.png)

Para integrar Auth0 es necesario crear una cuenta e inmediatamente se crea una Api de la siguiente forma:

![alt text](image-4.png)

![alt text](image-5.png)

A continuación es necesario tener en cuenta el Identifier que nos proporciona Auth0

![alt text](image-6.png)

En la sección de permisos es necesario crear permisos siendo estos 2 los necesarios:

![alt text](image-7.png)

En la sección de Machine To Machine Applications es necesario activar la aplicación creada y permitir los permisos creados anteriormente:

![alt text](image-8.png)

En el apartado de aplicaciónes ingresamos al creado y se toman en cuenta la información básica:

![alt text](image-9.png)

![alt text](image-10.png)

Se modifica los URLs a los necesarios para poder correr el inicio de sesión quedando de la siguiente forma:

![alt text](image-11.png)

En User Management es necesario iniciar sesión con la cuenta ya creada anteriormente para poder agregar permisos y roles quedando de la siguiente forma:

![alt text](image-12.png)
![alt text](image-13.png)
![alt text](image-14.png)
![alt text](image-15.png)

Quedando la aplicación con un inicio de sesión segura por medio de Auth0 donde solicita iniciar sesion primero para poder enviar un mensaje.

![alt text](image-16.png)
![alt text](image-19.png)
![alt text](image-17.png)
![alt text](image-18.png)

Si ya se ha ingresado las credenciales ya las toma directamente:

![alt text](image-20.png)

Sale un pantalla cargando:

![alt text](image-21.png)

Quedando finalizado el proceso y asi poder enviar el mensaje:

![alt text](image-22.png)
**Muchas gracias.**