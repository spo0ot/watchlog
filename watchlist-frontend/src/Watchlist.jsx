import { useEffect, useState } from "react";
import { SUPABASE } from './supabase';

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function Watchlist() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState('');
    const [error, setError] = useState('');

    // Going up by 1 means "fetch the list again"
    const [version, setVersion] = useState(0);

    // READ: get every movie, newest first
    useEffect(() => {
        SUPABASE
            .from('movies')
            .select()
            .order('id', {ascending: false})
            .then(({ data, error}) => {
                if (error) setError(error.message);
                else setMovies(data);
            });
    }, [version]);

    // After every change: show the error, or fetch the list again
    function finish({ error }) {
        setError(error ? error.message : '');
        if (!error) setVersion((v) => v + 1);
    }

    // CREATE
    async function addMovie(e) {
        e.preventDefault();
        const result = await SUPABASE.from('movies').insert({ title: title.trim() });
        if (!result.error) setTitle('');
        finish(result);
    }

    // UPDATE: 'Changes' is for example { watched: true }
    async function updateMovie(id, changes) {
        finish(await SUPABASE.from('movies').update(changes).eq('id', id));
    }

    function renameMovie(movie) {
        const newTitle = window.prompt('New title:', movie.title);
        if (newTitle?.trim()) updateMovie(movie.id, {title: newTitle.trim() });
    }

    // DELETE
    async function deleteMovie(movie) {
        if (!window.confirm(`Delete "${movie.title}"?`)) return;
        finish(await SUPABASE.from('movies').delete().eq('id', movie.id));
    }

    // Draws one rating dropdown. "Column" is rating_s or rating_w
    function ratingPicker(movie, column, name) {
        return(
            <label>
                {name}{' '}
                <select value={movie[column] ?? ''} onChange={(e) => updateMovie(movie.id, { [column]: e.target.value ? Number(e.target.value) : null })}>
                    <option value="">-</option>
                    {SCORES.map((n) => (<option key={n} value={n}>{n}</option>))}
                </select>
            </label>
        );
    }

    return (
        <main>
            <header>
                <h1>Our Watchlist</h1>
                <button onClick={() => SUPABASE.auth.signOut()}>Log out</button>
            </header>

            <form onSubmit={addMovie}>
                <input placeholder="Movie title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <button>Add</button>
            </form>

            {error && <p className="error">{error}</p>}
            <ul>
                {movies.map((movie) => (
                    <li key={movie.id} className={movie.watched ? 'watched' : ''}>
                        <label className="title">
                            <input type="checkbox" checked={movie.watched} onChange={(e) => updateMovie(movie.id, { watched: e.target.checked })}/>
                            {movie.title}
                        </label>
                        {ratingPicker(movie, 'rating_s', 'S')}
                        {ratingPicker(movie, 'rating_w', 'W')}
                        <button onClick={() => renameMovie(movie)}>Rename</button>
                        <button onClick={() => deleteMovie(movie)}>Delete</button>
                    </li>
                ))}
            </ul>
        </main>
    );
}