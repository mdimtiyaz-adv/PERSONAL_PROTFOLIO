package com.portfolio;

import com.portfolio.config.ApplicationConfig;

public class Main {
    public static void main(String[] args) {
        ApplicationConfig config = ApplicationConfig.fromEnvironment();
        PortfolioApplication.create(config).start(config.port());
    }
}
