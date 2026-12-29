// import { useState } from 'react';
// import type { FormEvent } from "react";
// import { useToast } from '../../components/ToastProvider';
// import { useNavigate, Link } from 'react-router-dom';
// import { loginApi } from './auth.api';
// import { setAccessToken } from '../../lib/token';

// export default function LoginPage() {
//     const navigate = useNavigate();
//     const { showToast } = useToast();
//     const [email, setEmail] = useState(''); // bhaskar@example.com
//     const [password, setPassword] = useState(''); // password123 
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);

//     async function handleSubmit(e: FormEvent) {
//         e.preventDefault();
//         setError(null);
//         setLoading(true);

//         try {
//             const res = await loginApi({ email, password });
//             setAccessToken(res.accessToken);
//             navigate('/app/review');
//             showToast({ type: 'success', message: 'Logged in successfully.' });
//         } catch (err: any) {
//             setError(err.message || 'Failed to login');
//             showToast({ type: 'error', message: err.message || 'Failed to login' });
//             console.log("err ", err)
//         } finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <>
//             <form className="space-y-4" onSubmit={handleSubmit}>
//                 <div>
//                     <label className="block text-sm font-medium text-slate-200 mb-1">
//                         Email
//                     </label>
//                     <input
//                         type="email"
//                         disabled={loading}
//                         className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 disabled:opacity-60 disabled:cursor-not-allowed"
//                         placeholder="you@example.com"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                     />
//                 </div>

//                 <div>
//                     <label className="block text-sm font-medium text-slate-200 mb-1">
//                         Password
//                     </label>
//                     <input
//                         type="password"
//                         disabled={loading}
//                         className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 disabled:opacity-60 disabled:cursor-not-allowed"
//                         placeholder="••••••••"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                     />
//                 </div>

//                 {error && (
//                     <p className="text-xs text-red-400 bg-red-950/40 border border-red-800 rounded-lg px-3 py-2">
//                         {error}
//                     </p>
//                 )}

//                 <button
//                     type="submit"
//                     disabled={loading}
//                     className="flex w-full items-center justify-center rounded-lg bg-sky-500 py-2 text-sm font-medium text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                     {loading ? (
//                         <>
//                             <svg
//                                 className="mr-2 h-4 w-4 animate-spin text-white"
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                             >
//                                 <circle
//                                     className="opacity-25"
//                                     cx="12"
//                                     cy="12"
//                                     r="10"
//                                     stroke="currentColor"
//                                     strokeWidth="4"
//                                 />
//                                 <path
//                                     className="opacity-75"
//                                     fill="currentColor"
//                                     d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
//                                 />
//                             </svg>
//                             Signing in...
//                         </>
//                     ) : (
//                         'Sign in'
//                     )}
//                 </button>

//             </form>

//             <p className="mt-4 text-center text-xs text-slate-400">
//                 Don&apos;t have an account?{' '}
//                 {loading ? (
//                     <span className="cursor-not-allowed text-slate-500">
//                         Register
//                     </span>
//                 ) : (
//                     <Link to="/register" className="text-sky-400 hover:underline">
//                         Register
//                     </Link>
//                 )}
//             </p>
//         </>
//     );
// }


import { useRef, useState } from 'react';
import type { FormEvent } from "react";
import { useToast } from '../../components/ToastProvider';
import { useNavigate, Link } from 'react-router-dom';
import { loginApi } from './auth.api';
import { setAccessToken } from '../../lib/token';

export default function LoginPage() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const emailInputRef = useRef<HTMLInputElement>(null);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showDemo, setShowDemo] = useState(false);
    const [isBouncing, setIsBouncing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const DEMO_EMAIL = 'dummy@xyz.com';
    const DEMO_PASSWORD = 'dummy123';

    function handleFillDemo() {
        setIsBouncing(true);
        setEmail(DEMO_EMAIL);
        setPassword(DEMO_PASSWORD);
        setError(null);

        // Chhota sa delay taaki bounce animation dikhe, fir close hokar email par focus ho
        setTimeout(() => {
            setIsBouncing(false);
            setShowDemo(false);
            emailInputRef.current?.focus();
        }, 250);
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await loginApi({ email, password });
            setAccessToken(res.accessToken);
            navigate('/app/review');
            showToast({ type: 'success', message: 'Logged in successfully.' });
        } catch (err: any) {
            setError(err.message || 'Failed to login');
            showToast({ type: 'error', message: err.message || 'Failed to login' });
            console.log("err ", err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">
                        Email
                    </label>
                    <input
                        ref={emailInputRef}
                        type="email"
                        disabled={loading}
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 disabled:opacity-60 disabled:cursor-not-allowed"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            disabled={loading}
                            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 pr-10 text-sm text-slate-100 outline-none focus:border-sky-500 disabled:opacity-60 disabled:cursor-not-allowed"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            disabled={loading}
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-200 disabled:opacity-60"
                        >
                            {showPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {error && (
                    <p className="text-xs text-red-400 bg-red-950/40 border border-red-800 rounded-lg px-3 py-2">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center rounded-lg bg-sky-500 py-2 text-sm font-medium text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <svg
                                className="mr-2 h-4 w-4 animate-spin text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>
                            Signing in...
                        </>
                    ) : (
                        'Sign in'
                    )}
                </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-400">
                Don&apos;t have an account?{' '}
                {loading ? (
                    <span className="cursor-not-allowed text-slate-500">
                        Register
                    </span>
                ) : (
                    <Link to="/register" className="text-sky-400 hover:underline">
                        Register
                    </Link>
                )}
            </p>

            {/* Dummy Login Floating Popover (Zero Layout Shift) */}
            <div className="relative mt-3 flex justify-center">
                <button
                    type="button"
                    disabled={loading}
                    onClick={() => setShowDemo((prev) => !prev)}
                    className="text-xs font-medium text-sky-400/90 hover:text-sky-300 underline-offset-4 hover:underline transition-colors disabled:opacity-60"
                >
                    Dummy Login
                </button>

                {/* Animated Floating Box */}
                <div
                    className={`absolute top-full left-0 right-0 mt-3 z-20 rounded-xl border border-slate-700/80 bg-slate-900 p-3.5 shadow-2xl transition-all duration-200 ease-out origin-top ${showDemo
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                        }`}
                >
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs font-semibold text-slate-200">
                            Dummy Credentials
                        </span>
                        <button
                            type="button"
                            onClick={() => setShowDemo(false)}
                            aria-label="Close dummy credentials"
                            className="flex h-5 w-5 items-center justify-center rounded-md bg-red-500/15 text-red-400 hover:bg-red-500/30 hover:text-red-300 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-300 mb-3">
                        <div className="flex justify-between">
                            <span className="text-slate-400">Email:</span>
                            <code className="text-slate-100">{DEMO_EMAIL}</code>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-400">Password:</span>
                            <code className="text-slate-100">{DEMO_PASSWORD}</code>
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={handleFillDemo}
                        className={`w-full rounded-lg border border-sky-500/40 bg-sky-500/15 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25 active:scale-95 transition-all duration-150 disabled:opacity-60 ${isBouncing ? 'animate-bounce' : ''
                            }`}
                    >
                        Use Demo Credentials
                    </button>
                </div>
            </div>
        </>
    );
}