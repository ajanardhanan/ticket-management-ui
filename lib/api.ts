import {
  Agent,
  Ticket,
  Rating,
  AgentRating,
  CreateTicketRequest,
  UpdateTicketRequest,
  AssignTicketRequest,
  RateTicketRequest,
  CreateAgentRequest,
} from '@/types';

const API_BASE_URL = '/api';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Agent APIs
export const agentAPI = {
  getAll: () => fetchAPI<Agent[]>('/agents'),

  getById: (id: string) => fetchAPI<Agent>(`/agents/${id}`),

  create: (data: CreateAgentRequest) =>
    fetchAPI<Agent>('/agents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Ticket APIs
export const ticketAPI = {
  getAll: () => fetchAPI<Ticket[]>('/tickets'),

  getById: (id: string) => fetchAPI<Ticket>(`/tickets/${id}`),

  create: (data: CreateTicketRequest) =>
    fetchAPI<Ticket>('/tickets', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: UpdateTicketRequest) =>
    fetchAPI<Ticket>(`/tickets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  assign: (id: string, data: AssignTicketRequest) =>
    fetchAPI<Ticket>(`/tickets/${id}/assign`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  close: (id: string) =>
    fetchAPI<Ticket>(`/tickets/${id}/close`, {
      method: 'PUT',
    }),

  rate: (id: string, data: RateTicketRequest) =>
    fetchAPI<Rating>(`/tickets/${id}/rate`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAgentRatings: () => fetchAPI<AgentRating[]>('/tickets/agents/ratings'),
};
