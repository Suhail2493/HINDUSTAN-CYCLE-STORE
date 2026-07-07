package com.hindustancyclestore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class HindustanCycleStoreApplication {

	public static void main(String[] args) {
		SpringApplication.run(HindustanCycleStoreApplication.class, args);
	}

}
