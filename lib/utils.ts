import { TicketStatus, TicketPriority } from '@/types';

export function getStatusColor(status: TicketStatus): string {
  const colors: Record<TicketStatus, string> = {
    OPEN: 'bg-gray-100 text-gray-800 border-gray-300',
    IN_PROGRESS: 'bg-blue-100 text-blue-800 border-blue-300',
    PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    RESOLVED: 'bg-green-100 text-green-800 border-green-300',
    CLOSED: 'bg-purple-100 text-purple-800 border-purple-300',
  };
  return colors[status];
}

export function getPriorityColor(priority: TicketPriority): string {
  const colors: Record<TicketPriority, string> = {
    LOW: 'bg-green-50 text-green-700 border-green-200',
    MEDIUM: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    HIGH: 'bg-orange-50 text-orange-700 border-orange-200',
    URGENT: 'bg-red-50 text-red-700 border-red-200',
  };
  return colors[priority];
}

export function getPriorityIcon(priority: TicketPriority): string {
  const icons: Record<TicketPriority, string> = {
    LOW: '↓',
    MEDIUM: '=',
    HIGH: '↑',
    URGENT: '⚠',
  };
  return icons[priority];
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60));
      return `${minutes}m ago`;
    }
    return `${hours}h ago`;
  }
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
