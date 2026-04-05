'use client';

import { usePathname, useRouter } from 'next/navigation';

const NAV_ITEMS = [
  { id: 'board', label: 'Board', path: '/', icon: '📋' },
  { id: 'agents', label: 'Agents', path: '/agents', icon: '👥' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="w-64 bg-[#0747A6] text-white flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-blue-800">
        <h1 className="text-xl font-bold">Ticket Manager</h1>
        <p className="text-xs text-blue-200 mt-1">Project Management</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                pathname === item.path
                  ? 'bg-blue-700 text-white'
                  : 'text-blue-100 hover:bg-blue-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-800">
        <div className="text-xs text-blue-200">
          <p>Powered by Cloud Run</p>
          <p className="mt-1">GCP Project: aihealthcare-449603</p>
        </div>
      </div>
    </div>
  );
}
