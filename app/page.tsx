import Sidebar from '@/components/Sidebar';
import TicketBoard from '@/components/TicketBoard';

export default function Home() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <TicketBoard />
      </main>
    </div>
  );
}
