package com.portfolio.service;

import com.portfolio.dto.ContactRequest;

public interface EmailSender {
    void send(ContactRequest request);
}
