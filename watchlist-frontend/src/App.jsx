import { useEffect, useState } from "react";
import { SUPABASE } from "./supabase";
import Login from "./Login";
import Watchlist from "./Watchlist";

export default function app() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Runs once at the start, and again on every login or logout
    const { data } = SUPABASE.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, [] );

  if (loading) return <p>Loading...</p>;
  if (!session) return <Login />;
  return <Watchlist />;
};