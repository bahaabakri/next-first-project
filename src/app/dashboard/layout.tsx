import Link from 'next/link';
import React from 'react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <aside style={{ width: 220, background: '#f5f5f5', padding: 24 }}>
                <h2>Dashboard</h2>
                <nav>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li><Link href="/dashboard/activities">Activities</Link></li>
                        <li><Link href="/dashboard/statistics">Statistics</Link></li>
                    </ul>
                </nav>
            </aside>
            <main style={{ flex: 1, padding: 32 }}>
                {children}
            </main>
        </div>
    );
}