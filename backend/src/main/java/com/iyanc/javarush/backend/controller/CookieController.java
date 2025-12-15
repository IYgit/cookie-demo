package com.iyanc.javarush.backend.controller;

import com.iyanc.javarush.backend.model.CookieRequest;
import com.iyanc.javarush.backend.model.CookieResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/cookie")
@Tag(name = "Cookie Management", description = "API для управління HTTP-only cookies")
public class CookieController {

    private static final Logger logger = LoggerFactory.getLogger(CookieController.class);
    private static final String COOKIE_NAME = "DEMO_SESSION_ID";
    private static final int COOKIE_MAX_AGE = 24 * 60 * 60; // 24 години

    @Operation(
            summary = "Встановити HTTP-only cookie",
            description = "Встановлює HTTP-only cookie з вказаним значенням. Якщо значення не надано, генерується автоматично."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Cookie успішно встановлено"),
            @ApiResponse(responseCode = "400", description = "Невалідний запит")
    })
    @PostMapping("/set")
    public ResponseEntity<CookieResponse> setCookie(
            @Parameter(description = "Об'єкт з значенням для cookie") @RequestBody CookieRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse response) {

        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                httpRequest.getMethod(),
                httpRequest.getRequestURL(),
                httpRequest.getHeader("Origin"));

        String value = request.getValue();
        if (value == null || value.trim().isEmpty()) {
            value = "demo-" + UUID.randomUUID().toString().substring(0, 8);
        }

        Cookie cookie = createCookie(COOKIE_NAME, value, COOKIE_MAX_AGE);
        response.addCookie(cookie);

        CookieResponse cookieResponse = new CookieResponse(
                "Cookie successfully set",
                COOKIE_NAME,
                value,
                true,
                true
        );

        return ResponseEntity.ok(cookieResponse);
    }

    @Operation(
            summary = "Отримати значення cookie",
            description = "Читає HTTP-only cookie з запиту та повертає його значення"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Cookie знайдено або не знайдено (повертає статус в response)")
    })
    @GetMapping("/get")
    public ResponseEntity<CookieResponse> getCookie(HttpServletRequest request) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));

        Cookie[] cookies = request.getCookies();

        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (COOKIE_NAME.equals(cookie.getName())) {
                    CookieResponse cookieResponse = new CookieResponse(
                            "Cookie found",
                            COOKIE_NAME,
                            cookie.getValue(),
                            true,
                            true
                    );
                    return ResponseEntity.ok(cookieResponse);
                }
            }
        }

        CookieResponse cookieResponse = new CookieResponse(
                "Cookie not found",
                COOKIE_NAME,
                null,
                false,
                false
        );
        return ResponseEntity.ok(cookieResponse);
    }

    @Operation(
            summary = "Видалити cookie",
            description = "Видаляє HTTP-only cookie встановивши MaxAge=0"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Cookie успішно видалено")
    })
    @DeleteMapping("/delete")
    public ResponseEntity<CookieResponse> deleteCookie(HttpServletRequest request, HttpServletResponse response) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));

        Cookie cookie = createCookie(COOKIE_NAME, "", 0); // MaxAge=0 видаляє cookie
        response.addCookie(cookie);

        CookieResponse cookieResponse = new CookieResponse(
                "Cookie deleted",
                COOKIE_NAME,
                null,
                false,
                false
        );

        return ResponseEntity.ok(cookieResponse);
    }

    @Operation(
            summary = "Створити демо cookie",
            description = "Автоматично генерує та встановлює HTTP-only cookie з випадковим UUID"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Демо cookie успішно створено")
    })
    @GetMapping("/demo")
    public ResponseEntity<CookieResponse> demoCookie(HttpServletRequest request, HttpServletResponse response) {
        logger.info("🔵 Incoming Request: {} {} from origin: {}",
                request.getMethod(),
                request.getRequestURL(),
                request.getHeader("Origin"));

        String demoValue = "demo-" + UUID.randomUUID().toString();

        Cookie cookie = createCookie(COOKIE_NAME, demoValue, COOKIE_MAX_AGE);
        response.addCookie(cookie);

        CookieResponse cookieResponse = new CookieResponse(
                "Demo cookie created with random UUID",
                COOKIE_NAME,
                demoValue,
                true,
                true
        );

        return ResponseEntity.ok(cookieResponse);
    }

    /**
     * Допоміжний метод для створення cookie з правильними параметрами
     */
    private Cookie createCookie(String name, String value, int maxAge) {
        Cookie cookie = new Cookie(name, value);
        cookie.setHttpOnly(true);           // Захист від XSS
        cookie.setSecure(true);             // Тільки HTTPS (ngrok)
        cookie.setPath("/");                // Доступний для всіх шляхів
        cookie.setMaxAge(maxAge);           // Час життя
        // Для ngrok доменів - дозволити cross-site
        cookie.setAttribute("SameSite", "None");

        return cookie;
    }
}

