'use client';

import { Ticket, Agent } from '@/types';
import { getStatusColor, getPriorityColor, getPriorityIcon, formatDate } from '@/lib/utils';

interface TicketCardProps {
  ticket: Ticket;
  agents: Agent[];
  onClick: () => void;
}

export default function TicketCard({ ticket, agents, onClick }: TicketCardProps) {
  const assignedAgent = agents.find(a => a.id === ticket.assignedAgentId);

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors mb-3 shadow-sm"
    >
      {/* Title */}
      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
        {ticket.title}
      </h3>

      {/* Description */}
      {ticket.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {ticket.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Priority Badge */}
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(ticket.priority)}`}>
            <span>{getPriorityIcon(ticket.priority)}</span>
            {ticket.priority}
          </span>

          {/* Status Badge */}
          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getStatusColor(ticket.status)}`}>
            {ticket.status.replace('_', ' ')}
          </span>
        </div>

        {/* Assignee Avatar */}
        {assignedAgent ? (
          <div
            className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold"
            title={assignedAgent.name}
          >
            {assignedAgent.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
        ) : (
          <div
            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs"
            title="Unassigned"
          >
            ?
          </div>
        )}
      </div>

      {/* Timestamp */}
      <div className="text-xs text-gray-500 mt-2">
        Updated {formatDate(ticket.updatedAt)}
      </div>
    </div>
  );
}
