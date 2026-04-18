import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Briefcase, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { sendOtpEmail, verifyOtpCode } from '../lib/api'; // Import your new API calls

export default function AuthPage() {
    const [authStep, setAuthStep] = useState<'LOGIN' | 'SIGNUP' | 'OTP'>('LOGIN');
    const [authRole, setAuthRole] = useState<'SEEKER' | 'RECRUITER'>('SEEKER');
    const [email, setEmail] = useState('');

    // UI States
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    // OTP State
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();

    // 1. FIRE API TO SEND EMAIL
    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        setErrorMsg('');

        try {
            // Actually call the Express backend to trigger Brevo/Mailtrap
            await sendOtpEmail(email);
            setAuthStep('OTP');
        } catch (error: any) {
            setErrorMsg(error.response?.data?.error || "Failed to send code. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // 2. OTP Input Logic (Auto-focus & Backspace)
    const handleOtpChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        if (value && index < 5 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    // 3. FIRE API TO VERIFY CODE
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length < 6) return;

        setIsLoading(true);
        setErrorMsg('');

        try {
            // Check the code against the database
            const response = await verifyOtpCode({ email, token: code, role: authRole });

            // If success, save the real JWT token
            if (response.token) {
                localStorage.setItem('auth_token', response.token);
            }

            // Log them into Zustand and redirect
            login(authRole);
            navigate(authRole === 'SEEKER' ? '/jobs' : '/admin');

        } catch (error: any) {
            setErrorMsg(error.response?.data?.error || "Invalid or expired verification code.");
            setOtp(['', '', '', '', '', '']); // Clear the inputs on error
            inputRefs.current[0]?.focus();
        } finally {
            setIsLoading(false);
        }
    };

    // 4. OAuth Handlers
    const handleOAuth = (provider: 'google' | 'github') => {
        window.location.href = `http://localhost:5000/api/auth/${provider}?role=${authRole}`;
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-emerald-400/20 rounded-[100%] blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl shadow-2xl p-8 relative z-10 overflow-hidden"
            >
                {/* Global Error Message Banner */}
                {errorMsg && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium text-center animate-in slide-in-from-top-2">
                        {errorMsg}
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {/* STANDARD LOGIN / SIGNUP */}
                    {authStep !== 'OTP' && (
                        <motion.div key="auth-form" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl mb-4">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {authStep === 'LOGIN' ? 'Welcome back to Finwell' : 'Create your account'}
                                </h2>
                                <p className="text-slate-500 font-medium mt-2 text-sm">
                                    {authStep === 'LOGIN' ? 'Enter your email to receive a secure login code.' : 'Join Finwell Growth Solutions Pvt Ltd today.'}
                                </p>
                            </div>

                            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
                                <button type="button" onClick={() => setAuthRole('SEEKER')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${authRole === 'SEEKER' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                                    I'm a Candidate
                                </button>
                                <button type="button" onClick={() => setAuthRole('RECRUITER')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${authRole === 'RECRUITER' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                                    I'm Hiring
                                </button>
                            </div>

                            <form onSubmit={handleEmailSubmit} className="space-y-4">
                                {authStep === 'SIGNUP' && (
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input type="text" placeholder="Full Name" required className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
                                    </div>
                                )}

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        placeholder="Email address"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    />
                                </div>

                                <button type="submit" disabled={isLoading} className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 group disabled:opacity-70">
                                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                        <>Continue with Email <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                                    )}
                                </button>
                            </form>

                            <div className="my-6 flex items-center gap-3">
                                <div className="flex-1 h-px bg-slate-200"></div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Or continue with</span>
                                <div className="flex-1 h-px bg-slate-200"></div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => handleOAuth('google')} className="flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                                    <span className="text-sm font-bold text-slate-700">Google</span>
                                </button>
                                <button type="button" onClick={() => handleOAuth('github')} className="flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                                    <svg className="w-5 h-5 text-slate-900" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                                    <span className="text-sm font-bold text-slate-700">GitHub</span>
                                </button>
                            </div>

                            <div className="mt-8 text-center">
                                <p className="text-sm font-medium text-slate-500">
                                    {authStep === 'LOGIN' ? "Don't have an account?" : "Already have an account?"}
                                    <button type="button" onClick={() => setAuthStep(authStep === 'LOGIN' ? 'SIGNUP' : 'LOGIN')} className="ml-2 font-bold text-emerald-600 hover:text-emerald-700 hover:underline">
                                        {authStep === 'LOGIN' ? 'Sign up' : 'Log in'}
                                    </button>
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* OTP VERIFICATION WINDOW */}
                    {authStep === 'OTP' && (
                        <motion.div key="otp-form" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                            <button
                                onClick={() => { setAuthStep('LOGIN'); setErrorMsg(''); }}
                                className="absolute top-6 left-6 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>

                            <div className="text-center mb-8 mt-4">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl mb-4">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Check your email</h2>
                                <p className="text-slate-500 font-medium mt-2 text-sm">
                                    We sent a 6-digit verification code to <br />
                                    <span className="font-bold text-slate-700">{email}</span>
                                </p>
                            </div>

                            <form onSubmit={handleVerifyOtp} className="space-y-6">
                                <div className="flex justify-between gap-2">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            ref={(el) => (inputRefs.current[index] = el)}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                            className="w-12 h-14 text-center text-2xl font-black text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-sm"
                                        />
                                    ))}
                                </div>

                                <button
                                    type="submit"
                                    disabled={otp.join('').length < 6 || isLoading}
                                    className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:bg-slate-900"
                                >
                                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Code"}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}