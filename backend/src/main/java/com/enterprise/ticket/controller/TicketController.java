package com.enterprise.ticket.controller;

import com.enterprise.ticket.dto.AIAnalysisResult;
import com.enterprise.ticket.dto.TicketCreateRequest;
import com.enterprise.ticket.dto.TicketResponse;
import com.enterprise.ticket.dto.TicketUpdateRequest;
import com.enterprise.ticket.service.AIAnalysisService;
import com.enterprise.ticket.service.TicketService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Ticket Management", description = "APIs for managing support tickets")
@CrossOrigin(origins = "*")
public class TicketController {

    private final TicketService ticketService;
    private final AIAnalysisService aiAnalysisService;

    @PostMapping
    @Operation(summary = "Create a new support ticket with AI analysis")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Ticket created successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input data")
    })
    public ResponseEntity<TicketResponse> createTicket(@Valid @RequestBody TicketCreateRequest request) {
        log.info("POST /api/tickets - Creating ticket: {}", request.getTitle());
        TicketResponse response = ticketService.createTicket(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    @Operation(summary = "Get all tickets with pagination and search")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Tickets retrieved successfully")
    })
    public ResponseEntity<Page<TicketResponse>> getAllTickets(
            @Parameter(description = "Search keyword") @RequestParam(required = false) String search,
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") int size,
            @Parameter(description = "Sort field") @RequestParam(defaultValue = "createdAt") String sort,
            @Parameter(description = "Sort direction") @RequestParam(defaultValue = "desc") String direction) {

        log.info("GET /api/tickets - Fetching tickets, page: {}, size: {}, search: {}", page, size, search);

        Sort.Direction sortDirection = direction.equalsIgnoreCase("asc") ?
                Sort.Direction.ASC : Sort.Direction.DESC;

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, sort));

        Page<TicketResponse> tickets = ticketService.searchTickets(search, pageable);
        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get ticket by ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Ticket retrieved successfully"),
            @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    public ResponseEntity<TicketResponse> getTicketById(
            @Parameter(description = "Ticket ID") @PathVariable UUID id) {

        log.info("GET /api/tickets/{} - Fetching ticket", id);
        TicketResponse ticket = ticketService.getTicketById(id);
        return ResponseEntity.ok(ticket);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update ticket status and resolution notes")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Ticket updated successfully"),
            @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    public ResponseEntity<TicketResponse> updateTicket(
            @Parameter(description = "Ticket ID") @PathVariable UUID id,
            @Valid @RequestBody TicketUpdateRequest request) {

        log.info("PUT /api/tickets/{} - Updating ticket", id);
        TicketResponse response = ticketService.updateTicket(id, request);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{ticketId}/team/{teamId}")
    @Operation(summary = "Update ticket's assigned team")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Team updated successfully"),
            @ApiResponse(responseCode = "404", description = "Ticket or Team not found")
    })
    public ResponseEntity<TicketResponse> updateTicketTeam(
            @Parameter(description = "Ticket ID") @PathVariable UUID ticketId,
            @Parameter(description = "Team ID") @PathVariable UUID teamId) {

        log.info("PUT /api/tickets/{}/team/{} - Updating ticket team", ticketId, teamId);
        TicketResponse response = ticketService.updateTicketTeam(ticketId, teamId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a ticket")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Ticket deleted successfully"),
            @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    public ResponseEntity<Void> deleteTicket(
            @Parameter(description = "Ticket ID") @PathVariable UUID id) {

        log.info("DELETE /api/tickets/{} - Deleting ticket", id);
        ticketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/analyze")
    @Operation(summary = "Analyze ticket title and description with AI (preview)")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Analysis completed successfully")
    })
    public ResponseEntity<AIAnalysisResult> analyzeTicket(
            @Parameter(description = "Ticket title") @RequestParam String title,
            @Parameter(description = "Ticket description") @RequestParam String description) {

        log.info("POST /api/tickets/analyze - Analyzing ticket");
        AIAnalysisResult result = aiAnalysisService.analyzeTicket(title, description);
        return ResponseEntity.ok(result);
    }
}
