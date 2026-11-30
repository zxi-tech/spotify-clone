import { Head, Link, useForm } from '@inertiajs/react';
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from 'framer-motion';
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Check,
    Disc3,
    Eye,
    EyeOff,
    KeyRound,
    Lock,
    Mail,
    Music2,
    Radio,
    ShieldCheck,
    Sparkles,
    User,
} from 'lucide-react';
import { useState } from 'react';

const SPECTRUM_BARS = [
    0.35, 0.7, 0.95, 0.5, 0.85, 1.0, 0.6, 0.9, 0.45, 0.8, 0.95, 0.55, 0.75, 0.4, 0.85, 0.65, 0.5,
    0.9, 0.7, 0.4,
];

const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.07,
            delayChildren: 0.15,
        },
    },
};

const formItemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [typingPulse, setTypingPulse] = useState(0);

    // 3D Mouse Tilt Physics for Left Studio Showcase
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
    const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

    const handleDeckMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(xPct);
        mouseY.set(yPct);
    };

    const handleDeckMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const handleInputChange = (field, value) => {
        setData(field, value);
        setTypingPulse((prev) => prev + 1);
    };

    const fillDemoCredentials = (role) => {
        setTypingPulse((prev) => prev + 1);
        if (role === 'admin') {
            setData({
                email: 'admin@spotifyclone.test',
                password: 'password',
                remember: true,
            });
        } else {
            setData({
                email: 'user@spotifyclone.test',
                password: 'password',
                remember: true,
            });
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    const isDeckEngaged = Boolean(focusedField || data.email.length > 0 || data.password.length > 0);

    return (
        <>
            <Head title="Sign In — PulseStream Studio" />

            <div className="relative flex min-h-screen w-full overflow-hidden bg-[#111111] text-[#F5F0E8] selection:bg-[#C6A875] selection:text-[#111111]">
                {/* Ambient Architectural Grid & Warm Champagne Orbs */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.14]"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(245,240,232,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,240,232,0.06) 1px, transparent 1px)',
                        backgroundSize: '48px 48px',
                    }}
                />

                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.12, 0.22, 0.12],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -left-32 top-1/4 h-[480px] w-[480px] rounded-full bg-[#C6A875]/25 blur-[130px]"
                />

                <motion.div
                    animate={{
                        scale: [1.1, 0.95, 1.1],
                        opacity: [0.08, 0.16, 0.08],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-[#F5F0E8]/15 blur-[130px]"
                />

                {/* ========================================================= */}
                {/* LEFT PANEL: INTERACTIVE VINYL & TELEMETRY STUDIO DECK     */}
                {/* ========================================================= */}
                <div
                    onMouseMove={handleDeckMouseMove}
                    onMouseLeave={handleDeckMouseLeave}
                    style={{ perspective: 1200 }}
                    className="relative hidden w-[56%] flex-col justify-between border-r border-[#F5F0E8]/[0.08] bg-[#111111] p-10 lg:flex xl:p-14"
                >
                    {/* Top Brand & Back Link */}
                    <div className="relative z-10 flex items-center justify-between">
                        <Link href="/" className="group flex items-center gap-3">
                            <motion.div
                                whileHover={{ rotate: 12, scale: 1.05 }}
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6A875] text-[#111111] shadow-[0_0_25px_rgba(198,168,117,0.35)]"
                            >
                                <Music2 className="h-5 w-5 stroke-[2.5]" />
                            </motion.div>
                            <div>
                                <span className="block text-base font-extrabold tracking-tight text-[#F5F0E8]">
                                    PulseStream
                                </span>
                                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A875]">
                                    Lossless Audio Engine
                                </span>
                            </div>
                        </Link>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] px-3.5 py-1.5 text-xs font-medium text-[#F5F0E8]/75 transition hover:border-[#C6A875]/45 hover:text-[#F5F0E8]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 text-[#C6A875]" />
                            Explore Catalog
                        </Link>
                    </div>

                    {/* Center 3D Tilt Interactive Turntable Deck */}
                    <motion.div
                        style={{ rotateX, rotateY }}
                        className="relative z-10 mx-auto my-auto w-full max-w-lg rounded-3xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
                    >
                        {/* Deck Telemetry Header */}
                        <div className="mb-6 flex items-center justify-between border-b border-[#F5F0E8]/[0.08] pb-3.5 font-mono text-[10px]">
                            <div className="flex items-center gap-2 text-[#C6A875]">
                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        isDeckEngaged
                                            ? 'bg-[#C6A875] shadow-[0_0_10px_#C6A875] animate-ping'
                                            : 'bg-[#C6A875]'
                                    }`}
                                />
                                <span>
                                    {isDeckEngaged
                                        ? 'SIGNAL LOCKED // INPUT DETECTED'
                                        : 'MASTER DECK // STANDBY'}
                                </span>
                            </div>
                            <span className="text-[#F5F0E8]/45">24-BIT / 192KHZ</span>
                        </div>

                        {/* Turntable Platter & Tonearm Assembly */}
                        <div className="relative mx-auto my-4 flex h-64 w-64 items-center justify-center">
                            {/* Outer Platter Glow Ring */}
                            <motion.div
                                animate={{
                                    opacity: isDeckEngaged ? [0.35, 0.7, 0.35] : 0.2,
                                }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                                className="absolute inset-0 rounded-full border border-[#C6A875]/45 shadow-[0_0_50px_rgba(198,168,117,0.2)]"
                            />

                            {/* Rotating Vinyl Record */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: isDeckEngaged ? 4.5 : 14,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#F5F0E8]/15 bg-[#111111] shadow-2xl"
                                style={{
                                    backgroundImage: `
                                        repeating-radial-gradient(
                                            circle at center,
                                            #111111 0px,
                                            #111111 3px,
                                            #1E1E1E 4px,
                                            #111111 5px
                                        )
                                    `,
                                }}
                            >
                                {/* Specular Light Reflection */}
                                <div
                                    className="pointer-events-none absolute inset-0 rounded-full opacity-40"
                                    style={{
                                        background:
                                            'conic-gradient(from 45deg, transparent 0deg, rgba(198,168,117,0.38) 45deg, transparent 90deg, transparent 180deg, rgba(245,240,232,0.18) 225deg, transparent 270deg)',
                                    }}
                                />

                                {/* Center Record Label */}
                                <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-[#111111] bg-gradient-to-br from-[#D4B886] to-[#B0915D] text-[#111111] shadow-inner">
                                    <span className="font-mono text-[8px] font-black tracking-widest">
                                        PULSE
                                    </span>
                                    <div className="my-1 h-2.5 w-2.5 rounded-full bg-[#111111] ring-2 ring-[#1E1E1E]" />
                                    <span className="font-mono text-[7px] font-bold">SIDE A</span>
                                </div>
                            </motion.div>

                            {/* Mechanical Tonearm */}
                            <motion.div
                                animate={{
                                    rotate: isDeckEngaged ? 24 : 4,
                                }}
                                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                                style={{ originX: '80%', originY: '15%' }}
                                className="pointer-events-none absolute -right-4 top-2 z-20 h-44 w-16"
                            >
                                {/* Pivot Base */}
                                <div className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F0E8]/20 bg-[#1E1E1E] shadow-lg">
                                    <div className="h-3 w-3 rounded-full bg-[#C6A875]" />
                                </div>
                                {/* Arm Shaft */}
                                <div className="mx-auto h-32 w-1 rounded-full bg-gradient-to-b from-[#F5F0E8] via-[#F5F0E8]/70 to-[#F5F0E8]/35 shadow" />
                                {/* Cartridge Head */}
                                <div className="mx-auto -mt-1 h-4 w-2.5 -rotate-12 rounded-sm bg-[#C6A875] shadow-[0_0_10px_#C6A875]" />
                            </motion.div>
                        </div>

                        {/* Reactive Typing Frequency Visualizer */}
                        <div className="mt-5 rounded-2xl border border-[#F5F0E8]/[0.07] bg-[#111111] p-4">
                            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px]">
                                <span className="flex items-center gap-1.5 text-[#F5F0E8]/60">
                                    <Radio className="h-3 w-3 text-[#C6A875]" />
                                    KEYSTROKE HARMONIC MONITOR
                                </span>
                                <span className="text-[#C6A875]">
                                    {focusedField
                                        ? `ACTIVE: ${focusedField.toUpperCase()}`
                                        : 'IDLE'}
                                </span>
                            </div>

                            <div className="flex h-10 items-end justify-between gap-1">
                                {SPECTRUM_BARS.map((baseHeight, idx) => {
                                    const dynamicBoost =
                                        typingPulse > 0
                                            ? (((typingPulse + idx) % 5) + 1) * 0.16
                                            : 0;
                                    const targetScale = Math.min(
                                        1,
                                        baseHeight * (isDeckEngaged ? 0.85 : 0.35) + dynamicBoost,
                                    );

                                    return (
                                        <motion.span
                                            key={idx}
                                            animate={{
                                                scaleY: [
                                                    targetScale,
                                                    Math.max(0.2, targetScale * 0.55),
                                                    targetScale,
                                                ],
                                            }}
                                            transition={{
                                                duration: 0.45 + (idx % 4) * 0.12,
                                                repeat: Infinity,
                                                repeatType: 'mirror',
                                                ease: 'easeInOut',
                                            }}
                                            style={{ originY: 1 }}
                                            className={`h-full flex-1 rounded-full ${
                                                idx % 3 === 0
                                                    ? 'bg-[#C6A875]'
                                                    : idx % 2 === 0
                                                      ? 'bg-[#C6A875]/65'
                                                      : 'bg-[#F5F0E8]/20'
                                            }`}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>

                    {/* Bottom Editorial Quote */}
                    <div className="relative z-10 flex items-end justify-between text-xs text-[#F5F0E8]/50">
                        <p className="max-w-sm leading-relaxed">
                            “Precision acoustics meet zero-interruption streaming. Curate master
                            playlists and experience uncompressed sound.”
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#C6A875]/70">
                            REV 2.6 // STUDIO
                        </span>
                    </div>
                </div>

                {/* ========================================================= */}
                {/* RIGHT PANEL: PRECISION CHARCOAL AUTHENTICATION CONSOLE    */}
                {/* ========================================================= */}
                <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">
                    {/* Mobile Brand Header */}
                    <div className="mb-8 flex items-center justify-between lg:hidden">
                        <Link href="/" className="flex items-center gap-2.5 text-[#F5F0E8]">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C6A875] text-[#111111]">
                                <Music2 className="h-5 w-5 stroke-[2.5]" />
                            </div>
                            <span className="text-lg font-bold tracking-tight">PulseStream</span>
                        </Link>
                        <Link
                            href="/"
                            className="text-xs text-[#F5F0E8]/65 hover:text-[#C6A875]"
                        >
                            ← Back
                        </Link>
                    </div>

                    <motion.div
                        variants={formContainerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mx-auto w-full max-w-md"
                    >
                        {/* Header */}
                        <motion.div variants={formItemVariants} className="mb-7">
                            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#C6A875]/35 bg-[#C6A875]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#C6A875]">
                                <Sparkles className="h-3 w-3" />
                                Authenticated Access
                            </div>
                            <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F0E8]">
                                Welcome Back
                            </h1>
                            <p className="mt-1.5 text-sm text-[#F5F0E8]/60">
                                Enter your credentials to unlock your personal library and lossless
                                stream.
                            </p>
                        </motion.div>

                        {/* Session Status Banner */}
                        <AnimatePresence>
                            {status && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mb-5 rounded-xl border border-[#C6A875]/35 bg-[#1E1E1E] px-4 py-3 text-xs font-medium text-[#C6A875]"
                                >
                                    {status}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Login Form */}
                        <form onSubmit={submit} className="space-y-4">
                            {/* Email Field */}
                            <motion.div variants={formItemVariants}>
                                <label
                                    htmlFor="email"
                                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F0E8]/65"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail
                                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                                            focusedField === 'email'
                                                ? 'text-[#C6A875]'
                                                : 'text-[#F5F0E8]/40'
                                        }`}
                                    />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        autoComplete="username"
                                        onFocus={() => setFocusedField('email')}
                                        onBlur={() => setFocusedField(null)}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        placeholder="you@pulsestream.audio"
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-3 pl-10 pr-4 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
                                        required
                                    />
                                </div>
                                <AnimatePresence>
                                    {errors.email && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                                            {errors.email}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Password Field */}
                            <motion.div variants={formItemVariants}>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F0E8]/65"
                                    >
                                        Password
                                    </label>
                                    {canResetPassword && (
                                        <Link
                                            href="/forgot-password"
                                            className="text-xs font-medium text-[#F5F0E8]/60 transition hover:text-[#C6A875]"
                                        >
                                            Forgot password?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative">
                                    <KeyRound
                                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                                            focusedField === 'password'
                                                ? 'text-[#C6A875]'
                                                : 'text-[#F5F0E8]/40'
                                        }`}
                                    />
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        autoComplete="current-password"
                                        onFocus={() => setFocusedField('password')}
                                        onBlur={() => setFocusedField(null)}
                                        onChange={(e) =>
                                            handleInputChange('password', e.target.value)
                                        }
                                        placeholder="••••••••••••"
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-3 pl-10 pr-11 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={
                                            showPassword ? 'Hide password' : 'Show password'
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#F5F0E8]/45 transition hover:bg-[#111111]/60 hover:text-[#F5F0E8]"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                                <AnimatePresence>
                                    {errors.password && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                                            {errors.password}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Custom Animated Remember Me */}
                            <motion.div
                                variants={formItemVariants}
                                className="flex items-center justify-between pt-1"
                            >
                                <label className="group flex cursor-pointer items-center gap-2.5 select-none">
                                    <button
                                        type="button"
                                        role="checkbox"
                                        aria-checked={data.remember}
                                        onClick={() => setData('remember', !data.remember)}
                                        className={`flex h-5 w-5 items-center justify-center rounded-md border transition-all ${
                                            data.remember
                                                ? 'border-[#C6A875] bg-[#C6A875] text-[#111111]'
                                                : 'border-[#F5F0E8]/20 bg-[#1E1E1E] group-hover:border-[#C6A875]/50'
                                        }`}
                                    >
                                        {data.remember && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                    </button>
                                    <span className="text-xs text-[#F5F0E8]/65 group-hover:text-[#F5F0E8]">
                                        Keep session active for 30 days
                                    </span>
                                </label>
                            </motion.div>

                            {/* Tactile Submit Button */}
                            <motion.div variants={formItemVariants} className="pt-2">
                                <motion.button
                                    whileHover={{ scale: 1.015 }}
                                    whileTap={{ scale: 0.985 }}
                                    type="submit"
                                    disabled={processing}
                                    className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#C6A875] px-6 py-3.5 text-sm font-bold text-[#111111] shadow-[0_0_30px_rgba(198,168,117,0.28)] transition hover:bg-[#D4B886] disabled:opacity-60"
                                >
                                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F5F0E8]/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                                    {processing ? (
                                        <>
                                            <Disc3 className="h-4 w-4 animate-spin" />
                                            <span>Authenticating Stream...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Lock className="h-4 w-4" />
                                            <span>Enter Studio</span>
                                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </motion.button>
                            </motion.div>
                        </form>

                        {/* Footer Register Link */}
                        <motion.p
                            variants={formItemVariants}
                            className="mt-8 text-center text-xs text-[#F5F0E8]/55"
                        >
                            New to PulseStream?{' '}
                            <Link
                                href="/register"
                                className="font-semibold text-[#C6A875] underline-offset-4 transition hover:text-[#D4B886] hover:underline"
                            >
                                Create a free listener account
                            </Link>
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </>
    );
}