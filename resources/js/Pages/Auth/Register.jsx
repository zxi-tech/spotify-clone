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
    CheckCircle2,
    Disc3,
    Eye,
    EyeOff,
    KeyRound,
    Mail,
    Music2,
    Radio,
    ShieldCheck,
    Sliders,
    Sparkles,
    User,
} from 'lucide-react';
import { useMemo, useState } from 'react';

const WAVEFORM_BARS = [
    0.3, 0.65, 0.85, 0.45, 0.9, 1.0, 0.55, 0.8, 0.95, 0.5, 0.75, 0.4, 0.85, 0.7, 0.9, 0.45, 0.65,
    0.8, 0.5, 0.35,
];

const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.12,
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

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [typingPulse, setTypingPulse] = useState(0);

    // 3D Tilt Physics for Left Calibration Deck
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

    // Real-time Password Strength Calculation
    const passwordStrength = useMemo(() => {
        const pwd = data.password;
        if (!pwd) return { score: 0, label: 'Empty', color: 'bg-[#111111]' };
        let score = 0;
        if (pwd.length >= 8) score += 1;
        if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
        if (/\d/.test(pwd)) score += 1;
        if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

        if (score <= 1) return { score: 1, label: 'Weak Signal', color: 'bg-rose-400' };
        if (score === 2) return { score: 2, label: 'Moderate', color: 'bg-[#C6A875]/60' };
        if (score === 3) return { score: 3, label: 'Strong', color: 'bg-[#C6A875]' };
        return { score: 4, label: 'Studio Grade', color: 'bg-[#F5F0E8]' };
    }, [data.password]);

    const passwordsMatch =
        data.password.length > 0 &&
        data.password_confirmation.length > 0 &&
        data.password === data.password_confirmation;

    // 4-Stage Provisioning Steps
    const calibrationSteps = [
        {
            code: '01',
            label: 'Listener Identity',
            detail: data.name.trim() ? data.name : 'Awaiting display name',
            done: data.name.trim().length >= 2,
        },
        {
            code: '02',
            label: 'Stream Endpoint',
            detail: data.email.trim() ? data.email : 'Awaiting valid email',
            done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email),
        },
        {
            code: '03',
            label: 'Cipher Access Key',
            detail:
                data.password.length >= 8
                    ? `${passwordStrength.label} (${data.password.length} chars)`
                    : 'Minimum 8 characters',
            done: data.password.length >= 8,
        },
        {
            code: '04',
            label: 'Key Verification',
            detail: passwordsMatch ? 'Signature verified' : 'Confirm password match',
            done: passwordsMatch,
        },
    ];

    const completedCount = calibrationSteps.filter((step) => step.done).length;
    const readinessPercent = Math.round((completedCount / calibrationSteps.length) * 100);
    const isDeckEngaged = Boolean(focusedField || completedCount > 0);

    const submit = (e) => {
        e.preventDefault();
        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Create Account — PulseStream Studio" />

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
                    className="pointer-events-none absolute -left-32 top-1/3 h-[480px] w-[480px] rounded-full bg-[#C6A875]/25 blur-[130px]"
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
                {/* LEFT PANEL: 3D PROVISIONING & SIGNAL CALIBRATION CONSOLE  */}
                {/* ========================================================= */}
                <div
                    onMouseMove={handleDeckMouseMove}
                    onMouseLeave={handleDeckMouseLeave}
                    style={{ perspective: 1200 }}
                    className="relative hidden w-[55%] flex-col justify-between border-r border-[#F5F0E8]/[0.08] bg-[#111111] p-10 lg:flex xl:p-14"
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
                                    Listener Node Setup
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

                    {/* Center 3D Tilt Calibration Card */}
                    <motion.div
                        style={{ rotateX, rotateY }}
                        className="relative z-10 mx-auto my-auto w-full max-w-lg rounded-3xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
                    >
                        {/* Console Status Bar */}
                        <div className="mb-5 flex items-center justify-between border-b border-[#F5F0E8]/[0.08] pb-3.5 font-mono text-[10px]">
                            <div className="flex items-center gap-2 text-[#C6A875]">
                                <Sliders className="h-3.5 w-3.5" />
                                <span>PROFILE CALIBRATION // {readinessPercent}% READY</span>
                            </div>
                            <span className="text-[#F5F0E8]/45">NODE INIT</span>
                        </div>

                        {/* Overall Readiness Progress Meter */}
                        <div className="mb-6">
                            <div className="mb-1.5 flex justify-between font-mono text-[10px] text-[#F5F0E8]/60">
                                <span>CHANNEL GAIN &amp; INTEGRITY</span>
                                <span className="text-[#C6A875]">
                                    {completedCount} / 4 STAGES LOCKED
                                </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-[#111111] p-0.5 ring-1 ring-[#F5F0E8]/[0.08]">
                                <motion.div
                                    animate={{ width: `${readinessPercent}%` }}
                                    transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                                    className="h-full rounded-full bg-gradient-to-r from-[#B0915D] via-[#C6A875] to-[#F5F0E8] shadow-[0_0_14px_rgba(198,168,117,0.45)]"
                                />
                            </div>
                        </div>

                        {/* 4-Stage Interactive Checklist */}
                        <div className="space-y-2.5">
                            {calibrationSteps.map((step) => (
                                <motion.div
                                    key={step.code}
                                    animate={{
                                        borderColor: step.done
                                            ? 'rgba(198, 168, 117, 0.45)'
                                            : 'rgba(245, 240, 232, 0.08)',
                                        backgroundColor: step.done
                                            ? 'rgba(198, 168, 117, 0.12)'
                                            : 'rgba(17, 17, 17, 0.85)',
                                    }}
                                    className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span
                                            className={`font-mono text-[10px] font-bold ${
                                                step.done ? 'text-[#C6A875]' : 'text-[#F5F0E8]/35'
                                            }`}
                                        >
                                            {step.code}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-[#F5F0E8]">
                                                {step.label}
                                            </p>
                                            <p className="truncate font-mono text-[10px] text-[#F5F0E8]/50">
                                                {step.detail}
                                            </p>
                                        </div>
                                    </div>

                                    <motion.div
                                        initial={false}
                                        animate={{
                                            scale: step.done ? [0.8, 1.15, 1] : 1,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${
                                            step.done
                                                ? 'bg-[#C6A875] text-[#111111] shadow-[0_0_12px_rgba(198,168,117,0.45)]'
                                                : 'border border-[#F5F0E8]/10 bg-[#1E1E1E] text-[#F5F0E8]/25'
                                        }`}
                                    >
                                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Reactive Keystroke Harmonic Synthesizer */}
                        <div className="mt-5 rounded-2xl border border-[#F5F0E8]/[0.07] bg-[#111111] p-4">
                            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px]">
                                <span className="flex items-center gap-1.5 text-[#F5F0E8]/60">
                                    <Radio className="h-3 w-3 text-[#C6A875]" />
                                    SYNTHESIS CARRIER WAVE
                                </span>
                                <span className="text-[#C6A875]">
                                    {focusedField
                                        ? `TUNING: ${focusedField.replace('_', ' ').toUpperCase()}`
                                        : 'STANDBY'}
                                </span>
                            </div>

                            <div className="flex h-9 items-end justify-between gap-1">
                                {WAVEFORM_BARS.map((baseHeight, idx) => {
                                    const dynamicBoost =
                                        typingPulse > 0
                                            ? (((typingPulse + idx) % 5) + 1) * 0.15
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
                                                    Math.max(0.2, targetScale * 0.5),
                                                    targetScale,
                                                ],
                                            }}
                                            transition={{
                                                duration: 0.45 + (idx % 4) * 0.11,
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

                    {/* Bottom Perks Summary */}
                    <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#F5F0E8]/50">
                        <span>
                            <span className="text-[#C6A875]">✓</span> UNLIMITED PLAYLISTS
                        </span>
                        <span>
                            <span className="text-[#C6A875]">✓</span> LOSSLESS STREAMING
                        </span>
                        <span>
                            <span className="text-[#C6A875]">✓</span> SYNCED HISTORY
                        </span>
                    </div>
                </div>

                {/* ========================================================= */}
                {/* RIGHT PANEL: CHARCOAL REGISTRATION CONSOLE                */}
                {/* ========================================================= */}
                <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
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
                        {/* Heading */}
                        <motion.div variants={formItemVariants} className="mb-6">
                            <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F0E8]">
                                Create Studio Account
                            </h1>
                            <p className="mt-1.5 text-sm text-[#F5F0E8]/60">
                                Join PulseStream to curate custom playlists, save favorites, and
                                track your listening history.
                            </p>
                        </motion.div>

                        <form onSubmit={submit} className="space-y-4">
                            {/* Name Input */}
                            <motion.div variants={formItemVariants}>
                                <label
                                    htmlFor="name"
                                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F0E8]/65"
                                >
                                    Display Name
                                </label>
                                <div className="relative">
                                    <User
                                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                                            focusedField === 'name'
                                                ? 'text-[#C6A875]'
                                                : 'text-[#F5F0E8]/40'
                                        }`}
                                    />
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        autoComplete="name"
                                        onFocus={() => setFocusedField('name')}
                                        onBlur={() => setFocusedField(null)}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        placeholder="e.g. Alex Listener"
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-2.5 pl-10 pr-4 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
                                        required
                                    />
                                </div>
                                <AnimatePresence>
                                    {errors.name && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                                            {errors.name}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Email Input */}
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
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-2.5 pl-10 pr-4 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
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

                            {/* Password Input + Live Strength Bar */}
                            <motion.div variants={formItemVariants}>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F0E8]/65"
                                    >
                                        Password
                                    </label>
                                    {data.password.length > 0 && (
                                        <span className="font-mono text-[10px] font-semibold text-[#C6A875]">
                                            {passwordStrength.label}
                                        </span>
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
                                        autoComplete="new-password"
                                        onFocus={() => setFocusedField('password')}
                                        onBlur={() => setFocusedField(null)}
                                        onChange={(e) =>
                                            handleInputChange('password', e.target.value)
                                        }
                                        placeholder="Minimum 8 characters"
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-2.5 pl-10 pr-11 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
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

                                {/* 4-Segment Strength Meter */}
                                <div className="mt-2 grid grid-cols-4 gap-1.5">
                                    {[1, 2, 3, 4].map((level) => (
                                        <div
                                            key={level}
                                            className="h-1 overflow-hidden rounded-full bg-[#1E1E1E]"
                                        >
                                            <motion.div
                                                initial={false}
                                                animate={{
                                                    scaleX: passwordStrength.score >= level ? 1 : 0,
                                                }}
                                                transition={{ duration: 0.25 }}
                                                style={{ originX: 0 }}
                                                className={`h-full w-full ${passwordStrength.color}`}
                                            />
                                        </div>
                                    ))}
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

                            {/* Confirm Password Input */}
                            <motion.div variants={formItemVariants}>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="password_confirmation"
                                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F0E8]/65"
                                    >
                                        Confirm Password
                                    </label>
                                    {passwordsMatch && (
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#C6A875]">
                                            <CheckCircle2 className="h-3 w-3" />
                                            Matched
                                        </span>
                                    )}
                                </div>
                                <div className="relative">
                                    <ShieldCheck
                                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                                            passwordsMatch
                                                ? 'text-[#C6A875]'
                                                : focusedField === 'password_confirmation'
                                                  ? 'text-[#C6A875]'
                                                  : 'text-[#F5F0E8]/40'
                                        }`}
                                    />
                                    <input
                                        id="password_confirmation"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        autoComplete="new-password"
                                        onFocus={() => setFocusedField('password_confirmation')}
                                        onBlur={() => setFocusedField(null)}
                                        onChange={(e) =>
                                            handleInputChange(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Re-enter password"
                                        className="w-full rounded-xl border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-2.5 pl-10 pr-11 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 transition-all duration-200 focus:border-[#C6A875] focus:outline-none focus:ring-2 focus:ring-[#C6A875]/20"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                                        aria-label={
                                            showConfirmPassword
                                                ? 'Hide confirm password'
                                                : 'Show confirm password'
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#F5F0E8]/45 transition hover:bg-[#111111]/60 hover:text-[#F5F0E8]"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                                <AnimatePresence>
                                    {errors.password_confirmation && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                                            {errors.password_confirmation}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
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
                                            <span>Provisioning Listener Pass...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Activate Listener Account</span>
                                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </motion.button>
                            </motion.div>
                        </form>

                        {/* Footer Login Link */}
                        <motion.p
                            variants={formItemVariants}
                            className="mt-7 text-center text-xs text-[#F5F0E8]/55"
                        >
                            Already have a studio account?{' '}
                            <Link
                                href="/login"
                                className="font-semibold text-[#C6A875] underline-offset-4 transition hover:text-[#D4B886] hover:underline"
                            >
                                Sign in here
                            </Link>
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </>
    );
}