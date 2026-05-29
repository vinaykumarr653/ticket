export type Priority = 1 | 2 | 3 | 4;

export type SLAStatus = 'within_sla' | 'near_breach' | 'breached';

export type TicketStatus = 'open' | 'in_progress' | 'resolved';

export interface Team {
  id: string;
  name: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface Ticket {
  id: string;
  ticket_number: string;
  title: string;
  description: string | null;
  customer_name: string | null;
  customer_email: string | null;
  department: string | null;
  category_id: string | null;
  priority: Priority;
  team_id: string | null;
  sla_status: SLAStatus;
  confidence_score: number | null;
  status: TicketStatus;
  ai_response: string | null;
  root_cause_summary: string | null;
  resolution_notes: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  category?: Category;
  team?: Team;
}

export interface NewTicket {
  title: string;
  description: string;
  customer_name: string;
  customer_email: string;
  department: string;
}

export type Page = 'dashboard' | 'create' | 'analytics' | 'settings';
