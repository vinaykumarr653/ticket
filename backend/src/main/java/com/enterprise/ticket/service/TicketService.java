package com.enterprise.ticket.service;

import com.enterprise.ticket.dto.AIAnalysisResult;
import com.enterprise.ticket.dto.TicketCreateRequest;
import com.enterprise.ticket.dto.TicketResponse;
import com.enterprise.ticket.dto.TicketUpdateRequest;
import com.enterprise.ticket.entity.Category;
import com.enterprise.ticket.entity.Team;
import com.enterprise.ticket.entity.Ticket;
import com.enterprise.ticket.exception.ResourceNotFoundException;
import com.enterprise.ticket.repository.CategoryRepository;
import com.enterprise.ticket.repository.TeamRepository;
import com.enterprise.ticket.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class TicketService {

    private final TicketRepository ticketRepository;
    private final TeamRepository teamRepository;
    private final CategoryRepository categoryRepository;
    private final AIAnalysisService aiAnalysisService;

    public TicketResponse createTicket(TicketCreateRequest request) {
        log.info("Creating new ticket: {}", request.getTitle());

        AIAnalysisResult analysis = aiAnalysisService.analyzeTicket(request.getTitle(), request.getDescription());

        Category category = categoryRepository.findByName(analysis.getCategory())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + analysis.getCategory()));

        Team team = teamRepository.findByName(analysis.getTeam())
                .orElseThrow(() -> new ResourceNotFoundException("Team not found: " + analysis.getTeam()));

        String ticketNumber = generateTicketNumber();

        Ticket ticket = Ticket.builder()
                .ticketNumber(ticketNumber)
                .title(request.getTitle())
                .description(request.getDescription())
                .customerName(request.getCustomerName())
                .customerEmail(request.getCustomerEmail())
                .department(request.getDepartment())
                .category(category)
                .priority(analysis.getPriority())
                .team(team)
                .slaStatus(Ticket.SlaStatus.valueOf(analysis.getSlaStatus()))
                .confidenceScore(analysis.getConfidenceScore())
                .aiResponse(analysis.getAiResponse())
                .rootCauseSummary(analysis.getRootCauseSummary())
                .status(Ticket.TicketStatus.OPEN)
                .build();

        Ticket savedTicket = ticketRepository.save(ticket);
        log.info("Ticket created successfully: {}", ticketNumber);

        return TicketResponse.fromEntity(savedTicket);
    }

    @Transactional(readOnly = true)
    public TicketResponse getTicketById(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found with id: " + id));
        return TicketResponse.fromEntity(ticket);
    }

    @Transactional(readOnly = true)
    public Page<TicketResponse> getAllTickets(Pageable pageable) {
        return ticketRepository.findAll(pageable)
                .map(TicketResponse::fromEntity);
    }

    @Transactional(readOnly = true)
    public Page<TicketResponse> searchTickets(String search, Pageable pageable) {
        if (search == null || search.trim().isEmpty()) {
            return getAllTickets(pageable);
        }
        return ticketRepository.searchTickets(search.trim(), pageable)
                .map(TicketResponse::fromEntity);
    }

    public TicketResponse updateTicket(UUID id, TicketUpdateRequest request) {
        log.info("Updating ticket: {}", id);

        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found with id: " + id));

        if (request.getStatus() != null) {
            Ticket.TicketStatus newStatus = Ticket.TicketStatus.valueOf(request.getStatus().toUpperCase());
            ticket.setStatus(newStatus);

            if (newStatus == Ticket.TicketStatus.RESOLVED) {
                ticket.setResolvedAt(LocalDateTime.now());
            }
        }

        if (request.getPriority() != null) {
            ticket.setPriority(request.getPriority());
        }

        if (request.getAiResponse() != null) {
            ticket.setAiResponse(request.getAiResponse());
        }

        if (request.getResolutionNotes() != null) {
            ticket.setResolutionNotes(request.getResolutionNotes());
        }

        Ticket updatedTicket = ticketRepository.save(ticket);
        log.info("Ticket updated successfully: {}", id);

        return TicketResponse.fromEntity(updatedTicket);
    }

    public TicketResponse updateTicketTeam(UUID ticketId, UUID teamId) {
        log.info("Updating team for ticket: {} to team: {}", ticketId, teamId);

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found with id: " + ticketId));

        Team team = teamRepository.findById(teamId)
                .orElseThrow(() -> new ResourceNotFoundException("Team not found with id: " + teamId));

        ticket.setTeam(team);
        Ticket updatedTicket = ticketRepository.save(ticket);

        log.info("Team updated successfully for ticket: {}", ticketId);

        return TicketResponse.fromEntity(updatedTicket);
    }

    public void deleteTicket(UUID id) {
        log.info("Deleting ticket: {}", id);
        if (!ticketRepository.existsById(id)) {
            throw new ResourceNotFoundException("Ticket not found with id: " + id);
        }
        ticketRepository.deleteById(id);
        log.info("Ticket deleted successfully: {}", id);
    }

    @Transactional(readOnly = true)
    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    private String generateTicketNumber() {
        String date = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String random = String.format("%04d", ThreadLocalRandom.current().nextInt(10000));
        return "TKT-" + date + "-" + random;
    }
}
