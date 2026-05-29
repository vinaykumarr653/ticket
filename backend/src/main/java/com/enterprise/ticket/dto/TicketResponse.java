package com.enterprise.ticket.dto;

import com.enterprise.ticket.entity.Ticket;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketResponse {

    private UUID id;
    private String ticketNumber;
    private String title;
    private String description;
    private String customerName;
    private String customerEmail;
    private String department;
    private CategoryDto category;
    private Integer priority;
    private String priorityLabel;
    private TeamDto team;
    private String slaStatus;
    private Integer confidenceScore;
    private String status;
    private String aiResponse;
    private String rootCauseSummary;
    private String resolutionNotes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CategoryDto {
        private UUID id;
        private String name;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TeamDto {
        private UUID id;
        private String name;
    }

    public static TicketResponse fromEntity(Ticket ticket) {
        return TicketResponse.builder()
                .id(ticket.getId())
                .ticketNumber(ticket.getTicketNumber())
                .title(ticket.getTitle())
                .description(ticket.getDescription())
                .customerName(ticket.getCustomerName())
                .customerEmail(ticket.getCustomerEmail())
                .department(ticket.getDepartment())
                .category(ticket.getCategory() != null ?
                        CategoryDto.builder()
                                .id(ticket.getCategory().getId())
                                .name(ticket.getCategory().getName())
                                .build() : null)
                .priority(ticket.getPriority())
                .priorityLabel(getPriorityLabel(ticket.getPriority()))
                .team(ticket.getTeam() != null ?
                        TeamDto.builder()
                                .id(ticket.getTeam().getId())
                                .name(ticket.getTeam().getName())
                                .build() : null)
                .slaStatus(ticket.getSlaStatus().name())
                .confidenceScore(ticket.getConfidenceScore())
                .status(ticket.getStatus().name())
                .aiResponse(ticket.getAiResponse())
                .rootCauseSummary(ticket.getRootCauseSummary())
                .resolutionNotes(ticket.getResolutionNotes())
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .resolvedAt(ticket.getResolvedAt())
                .build();
    }

    private static String getPriorityLabel(Integer priority) {
        return switch (priority) {
            case 1 -> "P1 Critical";
            case 2 -> "P2 High";
            case 3 -> "P3 Medium";
            case 4 -> "P4 Low";
            default -> "P3 Medium";
        };
    }
}
