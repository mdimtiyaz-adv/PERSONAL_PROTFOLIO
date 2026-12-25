package com.portfolio.service;

public class EmailProviderRejectedException extends RuntimeException {
    public EmailProviderRejectedException() {
        super("The email provider rejected the request.");
    }
}
