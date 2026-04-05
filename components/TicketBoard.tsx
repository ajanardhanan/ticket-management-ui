'use client';

import { useState, useEffect } from 'react';
import { Ticket, Agent, TicketStatus } from '@/types';
import { ticketAPI, agentAPI } from '@/lib/api';
import TicketCard from './TicketCard';
import TicketDetailModal from './TicketDetailModal';
import CreateTicketModal from './CreateTicketModal';

const STATUS_COLUMNS: { status: TicketStatus; label: string; color: string }[] = [
  { status: 'OPEN', label: 'Open', color: 'bg-gray-100' },
  { status: 'IN_PROGRESS', label: 'In Progress', color: 'bg-blue-100' },
  { status: 'PENDING', label: 'Pending', color: 'bg-yellow-100' },
  { status: 'RESOLVED', label: 'Resolved', color: 'bg-green-100' },
  { status: 'CLOSED', label: 'Closed', color: 'bg-purple-100' },
];

export default function TicketBoard() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [ticketsData, agentsData] = await Promise.all([
        ticketAPI.getAll(),
        agentAPI.getAll(),
      ]);
      setTickets(ticketsData);
      setAgents(agentsData);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const getTicketsByStatus = (status: TicketStatus) => {
    return tickets.filter(t => t.status === status);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ticket Board</h1>
            <p className="text-sm text-gray-600 mt-1">
              {tickets.length} total tickets
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
          >
            <span className="text-xl leading-none">+</span>
            Create Ticket
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-4 h-full min-w-max">
          {STATUS_COLUMNS.map(({ status, label, color }) => {
            const statusTickets = getTicketsByStatus(status);
            return (
              <div key={status} className="flex-shrink-0 w-80 flex flex-col">
                {/* Column Header */}
                <div className={`${color} rounded-t-lg px-4 py-3 border-b-2 border-gray-300`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">{label}</h3>
                    <span className="bg-white px-2 py-1 rounded text-sm font-medium text-gray-600">
                      {statusTickets.length}
                    </span>
                  </div>
                </div>

                {/* Column Body */}
                <div className="bg-gray-50 flex-1 rounded-b-lg p-3 overflow-y-auto">
                  {statusTickets.length === 0 ? (
                    <div className="text-center text-gray-400 text-sm py-8">
                      No tickets
                    </div>
                  ) : (
                    statusTickets.map(ticket => (
                      <TicketCard
                        key={ticket.id}
                        ticket={ticket}
                        agents={agents}
                        onClick={() => setSelectedTicket(ticket)}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {selectedTicket && (
        <TicketDetailModal
          ticket={selectedTicket}
          agents={agents}
          onClose={() => setSelectedTicket(null)}
          onUpdate={() => {
            loadData();
            setSelectedTicket(null);
          }}
        />
      )}

      {showCreateModal && (
        <CreateTicketModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={loadData}
        />
      )}
    </div>
  );
}
