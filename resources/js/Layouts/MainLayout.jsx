import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import PlayerBar from '../Components/Layout/PlayerBar';
import Sidebar from '../Components/Layout/Sidebar';
import TopBar from '../Components/Layout/TopBar';
import { PlayerProvider } from '../Contexts/PlayerContext';

export default function MainLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { props } = usePage();
    const flash = props.flash;

    return (
        <PlayerProvider>
            <div className="flex h-screen flex-col overflow-hidden bg-[#111111] text-[#F5F0E8] antialiased">
                <div className="flex flex-1 overflow-hidden">
                    <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                    <div className="flex flex-1 flex-col overflow-hidden">
                        <TopBar onOpenSidebar={() => setSidebarOpen(true)} />

                        <main className="flex-1 overflow-y-auto px-4 py-6 lg:px-8">
                            {/* Flash Notifications */}
                            {flash?.success && (
                                <div className="mb-6 rounded-xl border border-[#C6A875]/35 bg-[#1E1E1E] px-4 py-3 text-sm text-[#C6A875]">
                                    {flash.success}
                                </div>
                            )}
                            {flash?.error && (
                                <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-sm text-rose-300">
                                    {flash.error}
                                </div>
                            )}

                            {children}
                        </main>
                    </div>
                </div>

                <PlayerBar />
            </div>
        </PlayerProvider>
    );
}