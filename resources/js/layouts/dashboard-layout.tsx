import { type ReactNode } from 'react';
import Sidebar from '@/components/dashboard/sidebar';
import Topbar from '@/components/dashboard/topbar';
import '@/styles/tokens.css';
import './dashboard-layout.css';

interface DashboardLayoutProps {
  children: ReactNode;
  is_requster?: boolean;
}

export default function DashboardLayout({
  children,
  is_requster = false,
}: DashboardLayoutProps) {
  return (
    <div className="dashboard">
      <Sidebar is_requster={is_requster} />

      <div className="dashboard__body">
        <Topbar />
        <main className="dashboard__content">{children}</main>
      </div>
    </div>
  );
}