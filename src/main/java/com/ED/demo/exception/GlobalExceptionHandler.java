package com.ED.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ResponseStatus(HttpStatus.BAD_REQUEST) // Επιστρέφει 400 Bad Request
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Map<String, String> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();

        // Παίρνει όλα τα λάθη από το Validation
        ex.getBindingResult().getFieldErrors().forEach(error -> {
            // error.getField() είναι το όνομα του πεδίου (π.χ. firstName)
            // error.getDefaultMessage() είναι το μήνυμα που έγραψες στο @NotBlank
            errors.put(error.getField(), error.getDefaultMessage());
        });

        return errors; // Στέλνει πίσω ένα καθαρό JSON: {"firstName": "...", "lastName": "..."}
    }
}
