package com.iyanc.javarush.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CookieResponse {
    private String message;
    private String cookieName;
    private String cookieValue;
    private boolean httpOnly;
    private boolean secure;
}
