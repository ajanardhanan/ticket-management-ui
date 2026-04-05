export interface Agent {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedAgentId: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
}

export interface Rating {
  id: string;
  ticketId: string;
  agentId: string;
  score: number;
  feedback: string;
  createdAt: string;
}

export interface AgentRating {
  agentId: string;
  agentName: string;
  averageScore: number;
  totalRatings: number;
}

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'PENDING' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface CreateTicketRequest {
  title: string;
  description: string;
  priority: TicketPriority;
}

export interface UpdateTicketRequest {
  title?: string;
  description?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
}

export interface AssignTicketRequest {
  agentId: string;
}

export interface RateTicketRequest {
  score: number;
  feedback: string;
}

export interface CreateAgentRequest {
  name: string;
  email: string;
}
