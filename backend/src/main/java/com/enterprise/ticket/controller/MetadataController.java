package com.enterprise.ticket.controller;

import com.enterprise.ticket.entity.Category;
import com.enterprise.ticket.entity.Team;
import com.enterprise.ticket.service.TicketService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Metadata", description = "APIs for teams and categories")
@CrossOrigin(origins = "*")
public class MetadataController {

    private final TicketService ticketService;

    @GetMapping("/teams")
    @Operation(summary = "Get all support teams")
    public ResponseEntity<List<Team>> getAllTeams() {
        log.info("GET /api/teams - Fetching all teams");
        List<Team> teams = ticketService.getAllTeams();
        return ResponseEntity.ok(teams);
    }

    @GetMapping("/categories")
    @Operation(summary = "Get all ticket categories")
    public ResponseEntity<List<Category>> getAllCategories() {
        log.info("GET /api/categories - Fetching all categories");
        List<Category> categories = ticketService.getAllCategories();
        return ResponseEntity.ok(categories);
    }
}
