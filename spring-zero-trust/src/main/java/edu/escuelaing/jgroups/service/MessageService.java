package edu.escuelaing.jgroups.service;

import edu.escuelaing.jgroups.model.MessageEntry;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.LinkedList;
import java.util.List;

@Service
public class MessageService {

    private final LinkedList<MessageEntry> messages = new LinkedList<>();

    public void addMessage(String message, String clientIp) {
        MessageEntry entry = new MessageEntry(
                message,
                clientIp,
                LocalDateTime.now()
        );

        messages.addFirst(entry);

        if (messages.size() > 10) {
            messages.removeLast();
        }
    }

    public List<MessageEntry> getLastMessages() {
        return Collections.unmodifiableList(messages);
    }
}
