import { Link, router, usePage } from '@inertiajs/react';
import { Bell, ChevronLeft, ChevronRight, LogOut, Menu, Search, User } from 'lucide-react';
import { useState } from 'react';

export default function TopBar({ onOpenSidebar }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const isAdmin = Boolean(user?.is_admin);
    const [searchQuery, setSearchQuery] = useState(props.filters?.q || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/search', { q: searchQuery }, { preserveState: true });
    };

    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#F5F0E8]/[0.08] bg-[#111111]/90 px-4 backdrop-blur-xl lg:px-8">
            <div className="flex flex-1 items-center gap-3">
                <button
                    type="button"
                    onClick={onOpenSidebar}
                    className="rounded-lg p-2 text-[#F5F0E8]/70 hover:bg-[#1E1E1E] hover:text-[#F5F0E8] lg:hidden"
                >
                    <Menu className="h-5 w-5" />
                </button>

                {/* Browser History Navigation Controls */}
                <div className="hidden items-center gap-1.5 sm:flex">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        aria-label="Go back"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/70 transition hover:border-[#C6A875]/50 hover:text-[#F5F0E8]"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => window.history.forward()}
                        aria-label="Go forward"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/70 transition hover:border-[#C6A875]/50 hover:text-[#F5F0E8]"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>

                {isAdmin ? (
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F0E8]/60">
                        Catalog &amp; Moderation Workspace
                    </span>
                ) : (
                    <form onSubmit={handleSearch} className="relative w-full max-w-sm">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#F5F0E8]/45" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="What do you want to play?"
                            className="w-full rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] py-1.5 pl-9 pr-4 text-xs text-[#F5F0E8] placeholder-[#F5F0E8]/40 transition focus:border-[#C6A875] focus:outline-none focus:ring-1 focus:ring-[#C6A875]/50"
                        />
                    </form>
                )}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
                {user ? (
                    <>
                        {isAdmin && (
                            <Link
                                href="/admin/songs/moderation"
                                title="Moderation Queue"
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/80 transition hover:border-[#C6A875]/50 hover:text-[#C6A875]"
                            >
                                <Bell className="h-3.5 w-3.5" />
                            </Link>
                        )}

                        <Link
                            href="/profile"
                            className="flex items-center gap-2 rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] p-1 pr-3 text-xs font-medium text-[#F5F0E8] transition hover:border-[#C6A875]/50"
                        >
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C6A875] text-[#111111]">
                                <User className="h-3.5 w-3.5 stroke-[2.5]" />
                            </div>
                            <span className="hidden sm:inline">{user.name}</span>
                        </Link>

                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            title="Log out"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F0E8]/[0.08] bg-[#1E1E1E]/60 text-[#F5F0E8]/60 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                            <LogOut className="h-3.5 w-3.5" />
                        </Link>
                    </>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link
                            href="/register"
                            className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F5F0E8]/75 transition hover:text-[#F5F0E8]"
                        >
                            Sign Up
                        </Link>
                        <Link
                            href="/login"
                            className="rounded-full bg-[#C6A875] px-4 py-1.5 text-xs font-bold text-[#111111] transition hover:bg-[#D4B886]"
                        >
                            Log In
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}