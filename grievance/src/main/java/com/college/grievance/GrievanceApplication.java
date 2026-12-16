package com.college.grievance;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(exclude = {
        org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration.class
})
public class GrievanceApplication {

	public static void main(String[] args) {
		SpringApplication.run(GrievanceApplication.class, args);
	}

}
