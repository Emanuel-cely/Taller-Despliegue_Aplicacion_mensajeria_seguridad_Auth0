package edu.escuelaing.jgroups.model;

import java.time.LocalDateTime;

public class MessageEntry {

    private String message;
    private String clientIp;
    private LocalDateTime timestamp;

    public MessageEntry(String message, String clientIp, LocalDateTime timestamp) {
        this.message = message;
        this.clientIp = clientIp;
        this.timestamp = timestamp;
    }

    public String getMessage() {
        return message;
    }

    public String getClientIp() {
        return clientIp;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }
}
