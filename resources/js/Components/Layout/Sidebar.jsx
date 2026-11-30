import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Compass,
    Disc3,
    ExternalLink,
    Heart,
    History,
    Home,
    ListMusic,
    Mic2,
    Music2,
    PlusCircle,
    Radio,
    ShieldCheck,
    Sparkles,
    Tag,
    UploadCloud,
    X,
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
    const { url, props } = usePage();
    const user = props.auth?.user;
    const isAdmin = Boolean(user?.is_admin);

    const isActive = (path) => {
        if (path === '/') return url === '/';
        return url.startsWith(path);
    };

    const navItemClass = (path) =>
        `group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-150 ${
            isActive(path)
                ? 'bg-[#1E1E1E] text-[#F5F0E8] shadow-[inset_0_1px_0_0_rgba(198,168,117,0.22)] ring-1 ring-[#C6A875]/30'
                : 'text-[#F5F0E8]/60 hover:bg-[#1E1E1E]/65 hover:text-[#F5F0E8]'
        }`;

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-30 bg-[#111111]/80 backdrop-blur-sm lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-[#F5F0E8]/[0.08] bg-[#111111] transition-transform duration-200 lg:static lg:translate-x-0 ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Brand Header */}
                <div className="flex h-16 items-center justify-between border-b border-[#F5F0E8]/[0.06] px-5">
                    <Link
                        href={isAdmin ? '/admin/songs/moderation' : '/'}
                        className="group flex items-center gap-2.5 text-[#F5F0E8]"
                    >
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C6A875] text-[#111111] transition-transform duration-300 group-hover:rotate-6">
                            <Music2 className="h-4 w-4 stroke-[2.5]" />
                        </div>
                        <span className="text-[15px] font-bold tracking-tight text-[#F5F0E8]">
                            PulseStream
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-[#F5F0E8]/60 hover:bg-[#1E1E1E] hover:text-[#F5F0E8] lg:hidden"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation Sections */}
                <div className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
                    {isAdmin ? (
                        <div>
                            <p className="mb-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A875]">
                                Admin Console
                            </p>
                            <nav className="space-y-1">
                                <Link
                                    href="/admin/songs/moderation"
                                    onClick={onClose}
                                    className={navItemClass('/admin/songs/moderation')}
                                >
                                    <ShieldCheck
                                        className={`h-4 w-4 ${
                                            isActive('/admin/songs/moderation')
                                                ? 'text-[#C6A875]'
                                                : ''
                                        }`}
                                    />
                                    Catalog Moderation
                                </Link>
                                <Link
                                    href="/upload"
                                    onClick={onClose}
                                    className={navItemClass('/upload')}
                                >
                                    <UploadCloud
                                        className={`h-4 w-4 ${
                                            isActive('/upload') ? 'text-[#C6A875]' : ''
                                        }`}
                                    />
                                    Upload Master Track
                                </Link>
                                <Link
                                    href="/admin/artists"
                                    onClick={onClose}
                                    className={navItemClass('/admin/artists')}
                                >
                                    <PlusCircle
                                        className={`h-4 w-4 ${
                                            isActive('/admin/artists') ? 'text-[#C6A875]' : ''
                                        }`}
                                    />
                                    Manage Artists
                                </Link>
                                <Link
                                    href="/admin/albums"
                                    onClick={onClose}
                                    className={navItemClass('/admin/albums')}
                                >
                                    <Disc3
                                        className={`h-4 w-4 ${
                                            isActive('/admin/albums') ? 'text-[#C6A875]' : ''
                                        }`}
                                    />
                                    Manage Albums
                                </Link>
                                <Link
                                    href="/admin/genres"
                                    onClick={onClose}
                                    className={navItemClass('/admin/genres')}
                                >
                                    <Tag
                                        className={`h-4 w-4 ${
                                            isActive('/admin/genres') ? 'text-[#C6A875]' : ''
                                        }`}
                                    />
                                    Manage Genres
                                </Link>
                            </nav>
                        </div>
                    ) : (
                        <>
                            <div>
                                <p className="mb-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F0E8]/45">
                                    Discover
                                </p>
                                <nav className="space-y-0.5">
                                    <Link href="/" onClick={onClose} className={navItemClass('/')}>
                                        <Home
                                            className={`h-4 w-4 ${
                                                isActive('/') ? 'text-[#C6A875]' : ''
                                            }`}
                                        />
                                        Home
                                    </Link>
                                    <Link
                                        href="/search"
                                        onClick={onClose}
                                        className={navItemClass('/search')}
                                    >
                                        <Compass
                                            className={`h-4 w-4 ${
                                                isActive('/search') ? 'text-[#C6A875]' : ''
                                            }`}
                                        />
                                        Browse
                                    </Link>
                                    <Link
                                        href="/songs"
                                        onClick={onClose}
                                        className={navItemClass('/songs')}
                                    >
                                        <Radio
                                            className={`h-4 w-4 ${
                                                isActive('/songs') ? 'text-[#C6A875]' : ''
                                            }`}
                                        />
                                        Master Stream
                                    </Link>
                                </nav>
                            </div>

                            <div>
                                <p className="mb-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F0E8]/45">
                                    Your Library
                                </p>
                                <nav className="space-y-0.5">
                                    {user && (
                                        <>
                                            <Link
                                                href="/playlists"
                                                onClick={onClose}
                                                className={navItemClass('/playlists')}
                                            >
                                                <ListMusic
                                                    className={`h-4 w-4 ${
                                                        isActive('/playlists')
                                                            ? 'text-[#C6A875]'
                                                            : ''
                                                    }`}
                                                />
                                                Playlists
                                            </Link>
                                            <Link
                                                href="/favorites"
                                                onClick={onClose}
                                                className={navItemClass('/favorites')}
                                            >
                                                <Heart
                                                    className={`h-4 w-4 ${
                                                        isActive('/favorites')
                                                            ? 'text-[#C6A875]'
                                                            : ''
                                                    }`}
                                                />
                                                Liked Songs
                                            </Link>
                                        </>
                                    )}
                                    <Link
                                        href="/artists"
                                        onClick={onClose}
                                        className={navItemClass('/artists')}
                                    >
                                        <Mic2
                                            className={`h-4 w-4 ${
                                                isActive('/artists') ? 'text-[#C6A875]' : ''
                                            }`}
                                        />
                                        Artists
                                    </Link>
                                    <Link
                                        href="/albums"
                                        onClick={onClose}
                                        className={navItemClass('/albums')}
                                    >
                                        <Disc3
                                            className={`h-4 w-4 ${
                                                isActive('/albums') ? 'text-[#C6A875]' : ''
                                            }`}
                                        />
                                        Albums
                                    </Link>
                                    {user && (
                                        <Link
                                            href="/history"
                                            onClick={onClose}
                                            className={navItemClass('/history')}
                                        >
                                            <History
                                                className={`h-4 w-4 ${
                                                    isActive('/history')
                                                        ? 'text-[#C6A875]'
                                                        : ''
                                                }`}
                                            />
                                            History
                                        </Link>
                                    )}
                                </nav>
                            </div>
                        </>
                    )}
                </div>

                {/* Bottom Card (Charcoal Surface + Champagne Gold Accent) */}
                <div className="p-3.5">
                    {!user ? (
                        <motion.div
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-xl border border-[#C6A875]/25 bg-[#1E1E1E] p-4"
                        >
                            <p className="text-xs font-bold text-[#F5F0E8]">Unlock Lossless</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-[#F5F0E8]/65">
                                Sign in to curate playlists and sync across devices.
                            </p>
                            <Link
                                href="/login"
                                className="mt-3.5 inline-flex w-full items-center justify-center rounded-full bg-[#C6A875] px-3 py-2 text-xs font-bold text-[#111111] transition hover:bg-[#D4B886]"
                            >
                                Sign In
                            </Link>
                        </motion.div>
                    ) : isAdmin ? (
                        <div className="space-y-2 rounded-xl border border-[#C6A875]/25 bg-[#1E1E1E] p-3.5">
                            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-[#C6A875]">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span>ADMINISTRATOR MODE</span>
                            </div>
                            <Link
                                href="/"
                                className="flex items-center justify-between rounded-lg border border-[#F5F0E8]/[0.08] bg-[#111111] px-2.5 py-1.5 text-[11px] text-[#F5F0E8]/80 transition hover:border-[#C6A875]/40 hover:text-[#F5F0E8]"
                            >
                                <span>Public Storefront</span>
                                <ExternalLink className="h-3 w-3 text-[#C6A875]" />
                            </Link>
                        </div>
                    ) : (
                        <div className="nothing">
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
}