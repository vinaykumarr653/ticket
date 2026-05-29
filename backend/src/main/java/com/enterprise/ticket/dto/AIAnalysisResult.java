package com.enterprise.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIAnalysisResult {

    private String category;
    private Integer priority;
    private String priorityLabel;
    private String team;
    private String slaStatus;
    private Integer confidenceScore;
    private String rootCauseSummary;
    private String aiResponse;
    private DuplicateInfo duplicate;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DuplicateInfo {
        private String ticketNumber;
        private String title;
        private Integer similarity;
    }
}
