'use client';

import { useState } from 'react';
import { Ticket, Agent, TicketStatus, TicketPriority } from '@/types';
import { ticketAPI } from '@/lib/api';
import { getStatusColor, getPriorityColor, getPriorityIcon, formatDate } from '@/lib/utils';

interface TicketDetailModalProps {
  ticket: Ticket;
  agents: Agent[];
  onClose: () => void;
  onUpdate: () => void;
}

export default function TicketDetailModal({
  ticket,
  agents,
  onClose,
  onUpdate,
}: TicketDetailModalProps) {
  const [isAssigning, setIsAssigning] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isRating, setIsRating] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState(ticket.assignedAgentId || '');

  const assignedAgent = agents.find(a => a.id === ticket.assignedAgentId);

  const handleAssign = async () => {
    if (!selectedAgentId) return;
    setIsAssigning(true);
    try {
      await ticketAPI.assign(ticket.id, { agentId: selectedAgentId });
      onUpdate();
      onClose();
    } catch (error) {
      alert('Failed to assign ticket');
      console.error(error);
    } finally {
      setIsAssigning(false);
    }
  };

  const handleClose = async () => {
    setIsClosing(true);
    try {
      await ticketAPI.close(ticket.id);
      onUpdate();
      onClose();
    } catch (error) {
      alert('Failed to close ticket');
      console.error(error);
    } finally {
      setIsClosing(false);
    }
  };

  const handleRate = async () => {
    if (!ticket.assignedAgentId) {
      alert('Cannot rate unassigned ticket');
      return;
    }
    setIsRating(true);
    try {
      await ticketAPI.rate(ticket.id, { score: rating, feedback });
      alert('Rating submitted successfully!');
      setFeedback('');
      setRating(5);
    } catch (error) {
      alert('Failed to submit rating');
      console.error(error);
    } finally {
      setIsRating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded text-sm font-medium border ${getPriorityColor(ticket.priority)}`}>
                <span className="text-base">{getPriorityIcon(ticket.priority)}</span>
                {ticket.priority}
              </span>
              <span className={`inline-flex items-center px-3 py-1 rounded text-sm font-medium border ${getStatusColor(ticket.status)}`}>
                {ticket.status.replace('_', ' ')}
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">{ticket.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-600">{ticket.description || 'No description provided'}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <div className="text-xs text-gray-500 mb-1">Created</div>
              <div className="text-sm text-gray-900">{formatDate(ticket.createdAt)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Updated</div>
              <div className="text-sm text-gray-900">{formatDate(ticket.updatedAt)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Assignee</div>
              <div className="text-sm text-gray-900">
                {assignedAgent ? assignedAgent.name : 'Unassigned'}
              </div>
            </div>
            {ticket.closedAt && (
              <div>
                <div className="text-xs text-gray-500 mb-1">Closed</div>
                <div className="text-sm text-gray-900">{formatDate(ticket.closedAt)}</div>
              </div>
            )}
          </div>

          {/* Assign Section */}
          {ticket.status !== 'CLOSED' && (
            <div className="border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Assign to Agent</h3>
              <div className="flex gap-2">
                <select
                  value={selectedAgentId}
                  onChange={(e) => setSelectedAgentId(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select an agent...</option>
                  {agents.map(agent => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name} ({agent.email})
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAssign}
                  disabled={!selectedAgentId || isAssigning}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {isAssigning ? 'Assigning...' : 'Assign'}
                </button>
              </div>
            </div>
          )}

          {/* Rate Section */}
          {ticket.status === 'CLOSED' && ticket.assignedAgentId && (
            <div className="border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Rate Agent Performance</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Score (1-5)
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        onClick={() => setRating(score)}
                        className={`w-10 h-10 rounded-full text-lg font-semibold ${
                          rating >= score
                            ? 'bg-yellow-400 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Feedback
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Share your experience..."
                  />
                </div>
                <button
                  onClick={handleRate}
                  disabled={isRating}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {isRating ? 'Submitting...' : 'Submit Rating'}
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="border-t pt-6 flex gap-3">
            {ticket.status !== 'CLOSED' && (
              <button
                onClick={handleClose}
                disabled={isClosing}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {isClosing ? 'Closing...' : 'Close Ticket'}
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
