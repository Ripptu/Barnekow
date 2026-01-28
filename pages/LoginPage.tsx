import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowRight, AlertCircle, Loader2 } from 'lucide-react';

// Supabase Configuration
const SUPABASE_URL = 'https://mxydyfqvvclgterodyjj.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14eWR5ZnF2dmNsZ3Rlcm9keWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MjU3NjEsImV4cCI6MjA4NTIwMTc2MX0.QlanLCT9-dvrnEKfHz7OEnRQbO27wRrZJHXV-6UscMU';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setShake(false);

    // Simulate network delay for UX if connection is too fast
    await new Promise(r => setTimeout(r, 600));

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setLoading(false);
      setError("Zugangsdaten ungültig oder Nutzer nicht gefunden.");
      setShake(true);
      setTimeout(() => setShake(false), 500); // Reset shake animation
    } else {
      setSuccess(true);
      // Wait a moment to show success state before redirecting
      setTimeout(() => {
        onNavigate('shop'); // Redirect to Shop instead of Dashboard
      }, 800);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 font-sans">
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-2xl border border-slate-100">
        
        {/* Header */}
        <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Willkommen<span className="text-blue-600">Zurück</span>
            </h1>
            <p className="text-slate-500 mt-2 text-sm">Bitte melden Sie sich an, um fortzufahren.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className={`space-y-6 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
            
            {/* Email Input */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">E-Mail Adresse</label>
                <input 
                    type="email" 
                    id="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder-slate-400 font-medium text-slate-900"
                    placeholder="name@beispiel.de"
                    disabled={loading || success}
                />
            </div>

            {/* Password Input */}
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label htmlFor="password" className="block text-sm font-semibold text-slate-700">Passwort</label>
                    <button 
                        type="button" 
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        onClick={() => alert('Bitte kontaktieren Sie uns für einen Reset.')}
                        disabled={loading || success}
                    >
                        Vergessen?
                    </button>
                </div>
                <input 
                    type="password" 
                    id="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-slate-900"
                    placeholder="••••••••"
                    disabled={loading || success}
                />
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-center gap-2 animate-fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Submit Button */}
            <button 
                type="submit" 
                disabled={loading || success}
                className={`
                    w-full font-bold py-3.5 rounded-lg shadow-lg transition-all flex justify-center items-center gap-2
                    ${success 
                        ? 'bg-green-600 text-white shadow-green-600/20' 
                        : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white shadow-blue-600/20'}
                    ${(loading || success) ? 'cursor-not-allowed opacity-90' : ''}
                `}
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Prüfe Daten...</span>
                    </>
                ) : success ? (
                    <>
                        <span>Erfolg! Weiterleitung...</span>
                    </>
                ) : (
                    <>
                        <span>Anmelden</span>
                        <ArrowRight className="w-5 h-5" />
                    </>
                )}
            </button>
        </form>

        {/* Register Link */}
        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 mb-2">Noch kein Konto?</p>
            <button 
                onClick={() => onNavigate('signup')}
                className="text-primary font-bold hover:underline"
            >
                Jetzt kostenlos registrieren
            </button>
            <div className="mt-4">
                 <button onClick={() => onNavigate('home')} className="text-xs text-slate-400 hover:text-slate-600">
                    Zurück zur Startseite
                </button>
            </div>
        </div>
      </div>
      
      {/* Custom Keyframes for Shake Animation */}
      <style>{`
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;