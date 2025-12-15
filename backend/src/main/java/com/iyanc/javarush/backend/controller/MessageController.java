package com.iyanc.javarush.backend.controller;

import com.iyanc.javarush.backend.model.Message;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api")
@Tag(name = "Messages", description = "API для управління повідомленнями")
public class MessageController {

    private static final Logger logger = LoggerFactory.getLogger(MessageController.class);
    private final List<Message> messages = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();

    public MessageController() {
        // Add some demo messages
        messages.add(new Message(counter.incrementAndGet(), "Welcome to Cookie Demo!"));
        messages.add(new Message(counter.incrementAndGet(), "This is a Spring Boot + React application"));
    }

    @Operation(summary = "Отримати всі повідомлення", description = "Повертає список всіх повідомлень")
    @ApiResponse(responseCode = "200", description = "Список повідомлень успішно отримано")
    @GetMapping("/messages")
    public List<Message> getAllMessages(HttpServletRequest request) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));
        return messages;
    }

    @Operation(summary = "Додати нове повідомлення", description = "Створює нове повідомлення з автоматичним ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Повідомлення успішно створено"),
            @ApiResponse(responseCode = "400", description = "Невалідні дані")
    })
    @PostMapping("/messages")
    public Message addMessage(
            @Parameter(description = "Дані нового повідомлення") @RequestBody Message message,
            HttpServletRequest request) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));
        message.setId(counter.incrementAndGet());
        messages.add(message);
        return message;
    }

    @Operation(summary = "Видалити повідомлення", description = "Видаляє повідомлення за ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Повідомлення успішно видалено"),
            @ApiResponse(responseCode = "404", description = "Повідомлення не знайдено")
    })
    @DeleteMapping("/messages/{id}")
    public void deleteMessage(
            @Parameter(description = "ID повідомлення для видалення") @PathVariable Long id,
            HttpServletRequest request) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));
        messages.removeIf(msg -> msg.getId().equals(id));
    }
}

