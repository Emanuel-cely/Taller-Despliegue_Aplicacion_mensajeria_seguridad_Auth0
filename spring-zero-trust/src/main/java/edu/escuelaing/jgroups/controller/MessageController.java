package edu.escuelaing.jgroups.controller;

import edu.escuelaing.jgroups.service.MessageService;
import edu.escuelaing.jgroups.model.MessageEntry;
import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public void postMessage(@RequestBody String message, HttpServletRequest request) {
        String clientIp = request.getRemoteAddr();
        messageService.addMessage(message, clientIp);
    }

    @GetMapping
    public List<MessageEntry> getMessages() {
        return messageService.getLastMessages();
    }
}
