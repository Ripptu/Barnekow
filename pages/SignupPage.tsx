import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowRight, AlertCircle, Loader2, Check } from 'lucide-react';

// Supabase Configuration
const SUPABASE_URL = 'https://mxydyfqvvclgterodyjj.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14eWR5ZnF2dmNsZ3Rlcm9keWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MjU3NjEsImV4cCI6MjA4NTIwMTc2MX0.QlanLCT9-dvrnEKfHz7OEnRQbO27wRrZJHXV-6UscMU';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

interface SignupPageProps {
  onNavigate: (page: string) => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      setSuccess(true);
      // Wait a moment then redirect to login or shop
      setTimeout(() => {
          // Check if session was created immediately (some configs require email confirm)
          if(data.session) {
             onNavigate('shop');
          } else {
             // If email confirm is needed, maybe redirect to login or show instruction
             // But for this flow we assume direct access or redirect
             onNavigate('shop'); 
          }
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 font-sans">
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-2xl shadow-blue-900/10 border border-slate-100">
        
        {/* Header */}
        <div className="text-center mb-10">
            <div className="mb-6 flex justify-center">
                 <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                    Barnekow<span className="text-blue-600">Business</span>
                 </h1>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-6">
                Konto erstellen.
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">
                Registrieren Sie sich für schnellere Bestellungen und vollen Zugriff.
            </p>
        </div>

        {success ? (
             <div className="text-center py-10 animate-fade-in">
                 <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                     <Check size={40} strokeWidth={3} />
                 </div>
                 <h2 className="text-2xl font-bold text-slate-900 mb-2">Konto erstellt!</h2>
                 <p className="text-slate-500 mb-6">Willkommen bei Barnekow. Sie werden weitergeleitet...</p>
                 <button onClick={() => onNavigate('shop')} className="text-primary font-bold hover:underline">
                     Direkt zum Shop
                 </button>
             </div>
        ) : (
            /* Form */
            <form onSubmit={handleSignup} className="space-y-6">
                
                {/* Email Input */}
                <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">E-Mail Adresse</label>
                    <input 
                        type="email" 
                        id="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 text-slate-900 px-4 py-3 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 font-medium"
                        placeholder="name@firma.de"
                        disabled={loading}
                    />
                </div>

                {/* Password Input */}
                <div>
                    <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Passwort wählen</label>
                    <input 
                        type="password" 
                        id="password" 
                        required 
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white border border-slate-200 text-slate-900 px-4 py-3 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 font-medium"
                        placeholder="••••••••"
                        disabled={loading}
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
                    disabled={loading}
                    className={`
                        w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex justify-center items-center gap-2
                        ${loading ? 'cursor-not-allowed opacity-90' : ''}
                    `}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Erstelle Konto...</span>
                        </>
                    ) : (
                        <>
                            <span>Jetzt Registrieren</span>
                            <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>
            </form>
        )}

        {/* Footer */}
        {!success && (
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500 mb-2">Bereits ein Konto?</p>
                <button 
                    onClick={() => onNavigate('login')}
                    className="text-blue-600 font-bold hover:underline"
                >
                    Hier anmelden
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default SignupPage;