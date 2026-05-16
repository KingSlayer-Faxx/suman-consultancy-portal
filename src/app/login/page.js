"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/users');
            const users = await res.json();
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('user', JSON.stringify({ id: user.id, email: user.email, role: user.role }));
                if (user.role === 'ADMIN') {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
            } else {
                alert('Invalid credentials');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className="container flex-center animate-fade-in" style={{ minHeight: '80vh' }}>
            <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '400px' }}>
                <h2 className="text-center" style={{ marginBottom: '2rem' }}>Client Portal</h2>
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            className="input-field"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="input-field"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Sign In
                    </button>
                </form>
                <p className="text-center mt-4" style={{ fontSize: '0.875rem' }}>
                    For demo purposes, use mock users or <a href="/signup" style={{ color: 'var(--primary)', fontWeight: 500 }}>create one</a>.
                </p>
            </div>
        </main>
    );
}
