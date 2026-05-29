package com.enterprise.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TicketUpdateRequest {

    private String status;
    private Integer priority;
    private String aiResponse;
    private String resolutionNotes;
}
