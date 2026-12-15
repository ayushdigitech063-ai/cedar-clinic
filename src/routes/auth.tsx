import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { name: "robots", content: "noindex, nofollow" },
    { title: "Admin Sign In — Cedar Clinic" },
    { name: "description", content: "Sign in to manage Cedar Clinic appointments and services." },
    { property: "og:title", content: "Admin Sign In — Cedar Clinic" },
    { property: "og:description", content: "Sign in to manage Cedar Clinic appointments and services." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/admin" });
    });
  }, [nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null); setLoading(true);
    try {
      const res = mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
      setLoading(false);
      if (res.error) {
        setErr(res.error.message);
        return;
      }
      nav({ to: "/admin" });
    } catch (error: any) {
      setLoading(false);
      setErr(error?.message || "An unexpected error occurred");
    }
  }

  return (
    <div className="min-h-[80vh] grid place-items-center bg-slate-50 px-4 py-10">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="font-display text-2xl mb-1">{mode === "signin" ? "Admin sign in" : "Create admin account"}</h1>
        <p className="text-sm text-muted-foreground mb-6">Restricted to clinic staff.</p>
        <div className="space-y-4">
          <div><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><Label>Password</Label><Input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button disabled={loading} className="w-full rounded-md bg-[#1f6feb] text-white px-4 py-2 text-sm font-medium disabled:opacity-50">
            {loading ? "..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
          <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="w-full text-xs text-muted-foreground hover:text-foreground">
            {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
}
