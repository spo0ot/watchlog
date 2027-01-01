import { useState } from "react";
import { SUPABASE } from "./supabase";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleLogin(e) {
        e.preventDefault(); // Stop the page from reloading
        const { error } = await SUPABASE.auth.signInWithPassword({ email, password });
        setError(error ? error.message : '');
    }

    return (
        <main>
            <h1>Our Watchlist</h1>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button>Log in</button>
            </form>
            {error && <p className="error">{error}</p>}
        </main>
    );
}