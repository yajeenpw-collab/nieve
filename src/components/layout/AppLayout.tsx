import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { MobileNav } from './MobileNav';
import { BoardSelector } from './BoardSelector';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div id="app-root-layout" className="flex h-dvh w-full max-w-full bg-slate-50 overflow-x-clip overflow-y-hidden font-sans">
      {/* Desktop Collapsible Sidebar */}
      <Sidebar />

      {/* Mobile Drawer */}
      <MobileNav />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 max-w-full overflow-x-clip overflow-y-hidden">
        <TopBar />
        <BoardSelector />
        <main className="flex-1 min-h-0 w-full max-w-full min-w-0 overflow-y-auto overflow-x-clip px-3 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full min-w-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
