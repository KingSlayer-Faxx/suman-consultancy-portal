"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const [user, setUser] = useState(null);
    const [allProjects, setAllProjects] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const sessionUser = JSON.parse(localStorage.getItem('user') || 'null');
        if (!sessionUser || sessionUser.role !== 'ADMIN') {
            router.push('/login');
        } else {
            setUser(sessionUser);
            fetch('/api/projects').then(r => r.json()).then(setAllProjects).catch(console.error);
            fetch('/api/users').then(r => r.json()).then(setAllUsers).catch(console.error);
        }
    }, [router]);

    if (!user) return <div className="container mt-4 text-center">Loading Admin...</div>;

    return (
        <main className="container animate-fade-in" style={{ padding: '4rem 0' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h2>Admin <span style={{ color: 'var(--primary)', fontWeight: 300 }}>Dashboard</span></h2>
                <button className="btn btn-outline" onClick={() => { localStorage.removeItem('user'); router.push('/'); }}>Logout</button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <h3>Client Directory</h3>
                    <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
                        {allUsers.filter(u => u.role !== 'ADMIN').map(u => (
                            <li key={u.id} style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between' }}>
                                <span>{u.email}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {u.id.substring(0, 8)}</span>
                            </li>
                        ))}
                        {allUsers.filter(u => u.role !== 'ADMIN').length === 0 && <li style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>No clients found.</li>}
                    </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem' }}>
                    <h3>Active Projects</h3>
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {allProjects.map(p => (
                            <div key={p.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                                <h4 style={{ margin: 0 }}>{p.title}</h4>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>Client: {p.client?.email || p.clientId}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                    <span style={{ fontSize: '0.9rem' }}>Progress: {p.progress}%</span>
                                    <span style={{ fontSize: '0.8rem', background: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>{p.status}</span>
                                </div>
                            </div>
                        ))}
                        {allProjects.length === 0 && <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>No projects found.</p>}
                    </div>
                </div>
            </div>
        </main>
    );
}
