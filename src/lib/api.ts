const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

function normalizeStatus(status: string) {
  switch ((status || '').toUpperCase()) {
    case 'OPEN':
      return 'open';
    case 'IN_PROGRESS':
      return 'in_progress';
    case 'RESOLVED':
      return 'resolved';
    default:
      return status?.toLowerCase?.() || status;
  }
}

function normalizeSlaStatus(status: string) {
  switch ((status || '').toUpperCase()) {
    case 'WITHIN_SLA':
      return 'within_sla';
    case 'NEAR_BREACH':
      return 'near_breach';
    case 'BREACHED':
      return 'breached';
    default:
      return status?.toLowerCase?.() || status;
  }
}

function normalizeTeam(team: any) {
  if (!team) return undefined;
  return {
    id: team.id,
    name: team.name,
    created_at: team.createdAt || '',
  };
}

function normalizeCategory(category: any) {
  if (!category) return undefined;
  return {
    id: category.id,
    name: category.name,
    created_at: category.createdAt || '',
  };
}

function normalizeDuplicate(duplicate: any) {
  if (!duplicate) return null;
  return {
    ticket_number: duplicate.ticketNumber,
    title: duplicate.title,
    similarity: duplicate.similarity,
  };
}

function normalizeAnalysis(result: any) {
  if (!result) return result;
  return {
    ...result,
    duplicate: normalizeDuplicate(result.duplicate),
    sla: normalizeSlaStatus(result.slaStatus),
    confidence: result.confidenceScore,
  };
}

function normalizeTicket(ticket: any) {
  return {
    id: ticket.id,
    ticket_number: ticket.ticketNumber,
    title: ticket.title,
    description: ticket.description,
    customer_name: ticket.customerName,
    customer_email: ticket.customerEmail,
    department: ticket.department,
    category_id: ticket.category?.id ?? null,
    priority: ticket.priority,
    team_id: ticket.team?.id ?? null,
    sla_status: normalizeSlaStatus(ticket.slaStatus),
    confidence_score: ticket.confidenceScore,
    status: normalizeStatus(ticket.status),
    ai_response: ticket.aiResponse,
    root_cause_summary: ticket.rootCauseSummary,
    resolution_notes: ticket.resolutionNotes,
    created_at: ticket.createdAt,
    updated_at: ticket.updatedAt,
    resolved_at: ticket.resolvedAt,
    category: normalizeCategory(ticket.category),
    team: normalizeTeam(ticket.team),
  };
}

function normalizeTicketsPayload(data: any) {
  if (!data) return [];
  if (Array.isArray(data)) {
    return data.map(normalizeTicket);
  }
  if (Array.isArray(data.content)) {
    return data.content.map(normalizeTicket);
  }
  return [];
}

export const api = {
  async getTeams() {
    const response = await fetch(`${API_BASE_URL}/teams`);
    if (!response.ok) throw new Error('Failed to fetch teams');
    const data = await response.json();
    return data.map((team: any) => ({
      id: team.id,
      name: team.name,
      created_at: team.createdAt || '',
    }));
  },

  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    return data.map((category: any) => ({
      id: category.id,
      name: category.name,
      created_at: category.createdAt || '',
    }));
  },

  async getTickets(params: {
    search?: string;
    page?: number;
    size?: number;
    sort?: string;
    direction?: string;
  } = {}) {
    const queryParams = new URLSearchParams();
    if (params.search) queryParams.append('search', params.search);
    if (params.page !== undefined) queryParams.append('page', params.page.toString());
    if (params.size) queryParams.append('size', params.size.toString());
    if (params.sort) queryParams.append('sort', params.sort);
    if (params.direction) queryParams.append('direction', params.direction);

    const response = await fetch(`${API_BASE_URL}/tickets?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch tickets');
    const data = await response.json();
    return normalizeTicketsPayload(data);
  },

  async getTicketById(id: string) {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch ticket');
    const data = await response.json();
    return normalizeTicket(data);
  },

  async createTicket(ticketData: {
    title: string;
    description: string;
    customerName: string;
    customerEmail: string;
    department?: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: ticketData.title,
        description: ticketData.description,
        customerName: ticketData.customerName,
        customerEmail: ticketData.customerEmail,
        department: ticketData.department,
      }),
    });
    if (!response.ok) throw new Error('Failed to create ticket');
    const data = await response.json();
    return normalizeTicket(data);
  },

  async updateTicket(id: string, updates: { status?: string; resolutionNotes?: string; priority?: number; aiResponse?: string }) {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update ticket');
    const data = await response.json();
    return normalizeTicket(data);
  },

  async updateTicketTeam(ticketId: string, teamId: string) {
    const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/team/${teamId}`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to update ticket team');
    const data = await response.json();
    return normalizeTicket(data);
  },

  async deleteTicket(id: string) {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete ticket');
    return true;
  },

  async analyzeTicket(title: string, description: string) {
    const queryParams = new URLSearchParams();
    queryParams.append('title', title);
    queryParams.append('description', description);

    const response = await fetch(`${API_BASE_URL}/tickets/analyze?${queryParams}`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to analyze ticket');
    const data = await response.json();
    return normalizeAnalysis(data);
  },
};
