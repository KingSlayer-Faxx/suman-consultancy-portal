"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [projects, setProjects] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const sessionUser = JSON.parse(localStorage.getItem('user') || 'null');
        if (!sessionUser) {
            router.push('/login');
        } else {
            setUser(sessionUser);
            fetch('/api/projects')
                .then(res => res.json())
                .then(data => {
                    const userProjects = (data || []).filter(p => p.clientId === sessionUser.id);
                    setProjects(userProjects);
                })
                .catch(console.error);
        }
    }, [router]);

    if (!user) return <div className="container mt-4 text-center">Loading...</div>;

    return (
        <main className="container animate-fade-in" style={{ padding: '4rem 0' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h2>Welcome, <span style={{ color: 'var(--primary)' }}>{user.email}</span></h2>
                <button
                    className="btn btn-outline"
                    onClick={() => { localStorage.removeItem('user'); router.push('/'); }}
                >
                    Logout
                </button>
            </header>

            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>Your Consulting Projects</h3>
                {projects.length === 0 ? (
                    <p className="mt-4" style={{ color: 'var(--text-muted)' }}>You have no active projects at the moment.</p>
                ) : (
                    <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {projects.map(p => (
                            <div key={p.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                                <h4 style={{ margin: 0, color: 'var(--text)', fontSize: '1.25rem' }}>{p.title}</h4>
                                <p style={{ margin: '0.5rem 0 1rem 0' }}>{p.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                    <span>Status: <strong style={{ color: 'var(--secondary)' }}>{p.status}</strong></span>
                                    <span>{p.progress}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${p.progress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.5s ease' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="glass-card text-center" style={{ padding: '2rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Need Assistance?</h4>
                <p>Communicate directly with your Suman Consultancy experts.</p>
                <button className="btn btn-primary mt-4" onClick={() => alert('Support ticket modal would open here!')}>Open Support Ticket</button>
            </div>
        </main>
    );
}
