import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { sendPasswordResetEmail } from 'firebase/auth';
import sidePanelImg from '../../assets/Images/login_side_panel.jpg';
import Navbar from '../../shared/Navbar';
import Footer from '../../shared/Footer';
import { auth } from '../../shared/firebase';
import { useAuth } from '../vault-auth/AuthContext';

const Login = () => {
    const [role, setRole] = useState('Patient');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [formError, setFormError] = useState('');
    const [resetMessage, setResetMessage] = useState('');
    const { login, googleLogin, loading } = useAuth();
    const navigate = useNavigate();

    const roles = ['Patient', 'Doctor', 'Admin'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setResetMessage('');
        try {
            const loggedInUser = await login(email, password, role);
            navigate(`/${loggedInUser.role}/dashboard`);
        } catch (err) {
            setFormError(err.message || 'Failed to sign in. Please verify your credentials.');
        }
    };

    const handleGoogleSignIn = async () => {
        setFormError('');
        setResetMessage('');
        try {
            const loggedInUser = await googleLogin(role);
            navigate(`/${loggedInUser.role}/dashboard`);
        } catch (err) {
            setFormError(err.message || 'Google sign in failed.');
        }
    };

    const handleForgotPassword = async () => {
        setFormError('');
        setResetMessage('');
        const targetEmail = email.trim();
        if (!targetEmail) {
            setFormError('Please enter your email address above first so we can send a reset link.');
            return;
        }
        try {
            await sendPasswordResetEmail(auth, targetEmail);
            setResetMessage(`Password reset link sent to ${targetEmail}. Check your inbox or spam folder.`);
        } catch (err) {
            setFormError(err?.message || 'Unable to send password reset email. Please verify your email address.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Top Navbar */}
            <Navbar />

            {/* Main Login Split Section */}
            <main className="flex-1 flex flex-col md:flex-row border-b border-gray-100">
                {/* Left Banner Panel (Compact ~150px hero on mobile) */}
                <div
                    className="relative md:w-1/2 min-h-[148px] md:min-h-[640px] flex flex-col justify-between p-5 sm:p-10 lg:p-16 bg-cover bg-center text-white rounded-2xl md:rounded-3xl overflow-hidden shadow-md md:shadow-lg mt-4 mb-2 md:my-8 mx-4 md:mr-0 md:ml-12"
                    style={{ backgroundImage: `url(${sidePanelImg})` }}
                >

                    {/* Soft dark teal overlay for contrast */}
                    <div className="absolute inset-0 bg-emerald-950/45 backdrop-brightness-90" />

                    {/* Main Pitch */}
                    <div className="relative z-10 max-w-md my-auto py-2 md:py-10">
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-1.5 md:mb-4">
                            Healthcare, <br className="hidden md:inline" />
                            made easy.
                        </h2>
                        <p className="text-emerald-50/90 text-xs sm:text-base leading-relaxed">
                            Check your symptoms, book a doctor, and keep all your
                            reports in one secure place.
                        </p>
                    </div>

                    {/* Disclaimer Note (desktop only; also in footer) */}
                    <div className="hidden md:block relative z-10 text-xs text-emerald-100/80 pt-4">
                        All data is encrypted and stored securely. HealthConnect AI is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="md:w-1/2 flex items-center justify-center px-4 py-5 sm:p-12 lg:p-16 bg-gray-50/30">
                    <div className="w-full max-w-md">
                        {/* Welcome Heading */}
                        <div className="mb-6">
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                                Welcome back
                            </h1>
                            <p className="text-sm text-gray-500">
                                Sign in to continue to your dashboard.
                            </p>
                        </div>

                        {/* Role Segmented Switcher */}
                        <div className="bg-white border border-gray-200 rounded-full p-1 flex mb-6 shadow-xs">
                            {roles.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setRole(item)}
                                    className={`flex-1 py-2 text-sm font-medium rounded-full transition-all duration-200 cursor-pointer ${role === item
                                            ? 'bg-[#247359] text-white shadow-xs'
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {/* Error Message */}
                        {formError && (
                            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                                {formError}
                            </div>
                        )}

                        {/* Password Reset Confirmation */}
                        {resetMessage && (
                            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                                {resetMessage}
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                                    EMAIL
                                </label>
                                <input
                                    id="login-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-gray-400"
                                />
                            </div>

                            <div>
                                <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                                    PASSWORD
                                </label>
                                <div className="relative">
                                    <input
                                        id="login-password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        className="w-full px-4 py-2.5 pr-11 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-gray-400"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer rounded-lg"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword ? (
                                            <HiOutlineEyeOff className="w-5 h-5" />
                                        ) : (
                                            <HiOutlineEye className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={handleForgotPassword}
                                    className="text-xs sm:text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer bg-transparent border-0 p-0"
                                >
                                    Forgot password?
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-[#247359] hover:bg-[#1d5f49] text-white font-medium rounded-xl text-sm shadow-sm transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-50"
                            >
                                {loading ? 'Signing in...' : 'Sign in'}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6 text-center">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <span className="relative bg-gray-50/50 px-3 text-xs text-gray-500">
                                or
                            </span>
                        </div>

                        {/* Google Sign In */}
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={role === 'Admin' || loading}
                            title={role === 'Admin' ? 'OAuth prohibited for Admin accounts' : 'Sign in with Google'}
                            className="w-full py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium rounded-xl text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <FcGoogle className="w-5 h-5" />
                            <span>{role === 'Admin' ? 'Google OAuth Blocked for Admin' : 'Sign in with Google'}</span>
                        </button>

                        {/* Register Footer Link */}
                        <p className="text-center text-xs sm:text-sm text-gray-600 mt-6">
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
                            >
                                Register
                            </Link>
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Login;