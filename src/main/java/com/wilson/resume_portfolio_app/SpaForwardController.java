package com.wilson.resume_portfolio_app;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {
    @GetMapping({
            "/",
            "/about",
            "/projects",
            "/contact"
    })
    public String forward() {
        return "forward:/index.html";
    }
}
