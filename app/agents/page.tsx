import Sidebar from '@/components/Sidebar';
import AgentsList from '@/components/AgentsList';

export default function AgentsPage() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <AgentsList />
      </main>
    </div>
  );
}
