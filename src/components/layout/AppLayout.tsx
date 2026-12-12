import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { MobileNav } from './MobileNav';
import { FoundationNotice } from './FoundationNotice';
import { BoardSelector } from './BoardSelector';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div id="app-root-layout" className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      {/* Desktop Collapsible Sidebar */}
      <Sidebar />

      {/* Mobile Drawer */}
      <MobileNav />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar />
        <BoardSelector />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            <FoundationNotice />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
