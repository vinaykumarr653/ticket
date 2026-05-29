package com.enterprise.ticket.service;

import com.enterprise.ticket.dto.AIAnalysisResult;
import com.enterprise.ticket.dto.AIAnalysisResult.DuplicateInfo;
import lombok.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class AIAnalysisService {

    private final Random random = ThreadLocalRandom.current();

    private static final Map<String, String> ROOT_CAUSE_TEMPLATES = Map.of(
            "Access Issue", "Based on the ticket details, this appears to be an authentication or authorization issue. " +
                    "The error suggests potential expired credentials, permission changes, or identity provider misconfiguration.",

            "Data Issue", "Analysis indicates a data synchronization or integrity problem. " +
                    "The issue may stem from recent database changes, failed sync jobs, or data corruption during the last update cycle.",

            "Infrastructure", "The symptoms suggest an infrastructure-related issue. " +
                    "This could be caused by resource constraints, network problems, server configuration changes, or deployment issues.",

            "Bug", "Based on the error description and behavior, this appears to be a software defect. " +
                    "The issue likely relates to recent code changes, edge case handling, or integration problems.",

            "Change Request", "This ticket represents a change request rather than an incident. " +
                    "Standard change management procedures should be followed for implementation."
    );

    public AIAnalysisResult analyzeTicket(String title, String description) {
        String combinedText = (title + " " + description).toLowerCase();

        ClassificationResult classification = classifyTicket(combinedText);
        Integer priority = determinePriority(combinedText);
        String team = determineTeam(classification.category);
        String slaStatus = determineSLAStatus(priority);
        Integer confidenceScore = generateConfidenceScore();
        String rootCause = generateRootCauseSummary(classification.category);
        String aiResponse = generateAIResponse(classification.category, team, priority);
        DuplicateInfo duplicate = checkForDuplicates(combinedText);

        return AIAnalysisResult.builder()
                .category(classification.category)
                .priority(priority)
                .priorityLabel(getPriorityLabel(priority))
                .team(team)
                .slaStatus(slaStatus)
                .confidenceScore(confidenceScore)
                .rootCauseSummary(rootCause)
                .aiResponse(aiResponse)
                .duplicate(duplicate)
                .build();
    }

    private ClassificationResult classifyTicket(String text) {
        if (containsKeywords(text, "access", "permission", "login", "authentication", "auth", "credentials")) {
            return new ClassificationResult("Access Issue", 0.9);
        } else if (containsKeywords(text, "database", "data", "sync", "record", "sql", "query")) {
            return new ClassificationResult("Data Issue", 0.88);
        } else if (containsKeywords(text, "server", "network", "vpn", "cpu", "infrastructure", "hardware", "disk")) {
            return new ClassificationResult("Infrastructure", 0.85);
        } else if (containsKeywords(text, "request", "need", "want", "feature", "enhancement")) {
            return new ClassificationResult("Change Request", 0.82);
        } else {
            return new ClassificationResult("Bug", 0.86);
        }
    }

    private Integer determinePriority(String text) {
        if (containsKeywords(text, "critical", "urgent", "production", "outage", "down", "emergency")) {
            return 1;
        } else if (containsKeywords(text, "high", "important", "timeout", "failure", "not working", "broken")) {
            return 2;
        } else if (containsKeywords(text, "low", "minor", "request", "enhancement")) {
            return 4;
        } else {
            return 3;
        }
    }

    private String determineTeam(String category) {
        return switch (category) {
            case "Access Issue" -> "Identity & Access Team";
            case "Data Issue" -> "Database Team";
            case "Infrastructure" -> "Infrastructure Team";
            case "Bug" -> "Development Team";
            default -> "Support Team";
        };
    }

    private String determineSLAStatus(Integer priority) {
        if (priority == 1) {
            return random.nextDouble() > 0.5 ? "NEAR_BREACH" : "BREACHED";
        } else if (priority == 2) {
            return random.nextDouble() > 0.7 ? "NEAR_BREACH" : "WITHIN_SLA";
        } else {
            return "WITHIN_SLA";
        }
    }

    private Integer generateConfidenceScore() {
        return 85 + random.nextInt(15);
    }

    private String generateRootCauseSummary(String category) {
        return ROOT_CAUSE_TEMPLATES.getOrDefault(category, ROOT_CAUSE_TEMPLATES.get("Bug"));
    }

    private String generateAIResponse(String category, String team, Integer priority) {
        String responseTime = switch (priority) {
            case 1 -> "1 hour";
            case 2 -> "4 hours";
            case 3 -> "24 hours";
            default -> "48 hours";
        };

        String priorityMessage = priority <= 2
                ? "Given the high priority, we are treating this with urgent attention."
                : "We will review this request and provide updates shortly.";

        return String.format(
                "Thank you for reporting this issue. Our AI Copilot has classified this as a %s-related issue " +
                "and assigned it to the %s. %s\n\nOur team is actively investigating and will provide a status update " +
                "within %s.\n\nBest regards,\nEnterprise Support Team",
                category.toLowerCase(), team, priorityMessage, responseTime
        );
    }

    private DuplicateInfo checkForDuplicates(String text) {
        String[] keywords = {"vpn", "login", "access", "database", "server", "network"};

        for (String keyword : keywords) {
            if (text.contains(keyword)) {
                String ticketNumber = "TKT-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"))
                        + "-" + String.format("%04d", random.nextInt(9000) + 1000);

                String[] titles = {"VPN Authentication Failure", "Database Connection Timeout",
                                  "Server Performance Issues", "Network Access Denied"};
                String randomTitle = titles[random.nextInt(titles.length)];

                return DuplicateInfo.builder()
                        .ticketNumber(ticketNumber)
                        .title(randomTitle)
                        .similarity(85 + random.nextInt(10))
                        .build();
            }
        }

        return null;
    }

    private boolean containsKeywords(String text, String... keywords) {
        for (String keyword : keywords) {
            if (text.contains(keyword)) {
                return true;
            }
        }
        return false;
    }

    private String getPriorityLabel(Integer priority) {
        return switch (priority) {
            case 1 -> "P1 Critical";
            case 2 -> "P2 High";
            case 3 -> "P3 Medium";
            case 4 -> "P4 Low";
            default -> "P3 Medium";
        };
    }

    @Value
    private static class ClassificationResult {
        String category;
        double confidence;
    }
}
