import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    Disc3,
    Music2,
    Pause,
    Play,
    Plus,
    Radio,
    TrendingUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import AlbumCard from '../Components/Music/AlbumCard';
import ArtistCard from '../Components/Music/ArtistCard';
import SongRow from '../Components/Music/SongRow';
import { formatDuration, usePlayer } from '../Contexts/PlayerContext';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const VISUALIZER_BARS = [
    0.35, 0.65, 0.9, 0.55, 0.85, 1.0, 0.45, 0.75, 0.95, 0.6, 0.8, 0.4, 0.7, 0.9, 0.5, 0.65, 0.3,
];

export default function Home({
    recentlyAdded = [],
    popularSongs = [],
    featuredAlbums = [],
    artists = [],
    genres = [],
    recentlyPlayed = [],
}) {
    const { currentSong, isPlaying, playSong, togglePlay, addToQueue } = usePlayer();
    const [selectedGenreId, setSelectedGenreId] = useState('all');

    const greeting = useMemo(() => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    }, []);

    const quickAccessTracks = useMemo(() => {
        const pool = [...recentlyPlayed, ...recentlyAdded];
        const unique = [];
        const seen = new Set();
        for (const item of pool) {
            if (!seen.has(item.id)) {
                seen.add(item.id);
                unique.push(item);
            }
            if (unique.length === 6) break;
        }
        return unique;
    }, [recentlyPlayed, recentlyAdded]);

    const filteredMasterTracks = useMemo(() => {
        if (selectedGenreId === 'all') return popularSongs;
        return popularSongs.filter((song) => song.genre_id === selectedGenreId);
    }, [popularSongs, selectedGenreId]);

    const spotlightSong = popularSongs[0] || recentlyAdded[0] || null;
    const isSpotlightPlaying = spotlightSong && currentSong?.id === spotlightSong.id && isPlaying;

    const handleSpotlightPlay = () => {
        if (!spotlightSong) return;
        if (currentSong?.id === spotlightSong.id) {
            togglePlay();
        } else {
            playSong(spotlightSong, popularSongs.length > 0 ? popularSongs : [spotlightSong]);
        }
    };

    return (
        <>
            <Head title="Discover Lossless" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-9 pb-10"
            >
                {/* 1. Top Telemetry & Greeting + Animated Genre Pills */}
                <motion.section variants={itemVariants} className="space-y-4">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                        <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C6A875]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#C6A875] animate-pulse" />
                                LOSSLESS STREAM MODE // AUDIOPHILE REFERENCE
                            </div>
                            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#F5F0E8] sm:text-4xl">
                                {greeting}
                            </h1>
                        </div>

                        {/* Shared-Layout Animated Filter Pills */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setSelectedGenreId('all')}
                                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    selectedGenreId === 'all'
                                        ? 'text-[#111111]'
                                        : 'border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/75 hover:border-[#C6A875]/40 hover:text-[#F5F0E8]'
                                }`}
                            >
                                {selectedGenreId === 'all' && (
                                    <motion.span
                                        layoutId="activeGenrePill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        className="absolute inset-0 rounded-full bg-[#F5F0E8]"
                                    />
                                )}
                                <span className="relative z-10">All</span>
                            </button>

                            {genres.slice(0, 4).map((genre) => {
                                const active = selectedGenreId === genre.id;
                                return (
                                    <button
                                        key={genre.id}
                                        type="button"
                                        onClick={() => setSelectedGenreId(genre.id)}
                                        className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                            active
                                                ? 'text-[#111111]'
                                                : 'border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/75 hover:border-[#C6A875]/40 hover:text-[#F5F0E8]'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="activeGenrePill"
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 rounded-full bg-[#F5F0E8]"
                                            />
                                        )}
                                        <span className="relative z-10">{genre.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 2. Quick-Access 2x3 Compact Horizontal Grid */}
                    {quickAccessTracks.length > 0 && (
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                            {quickAccessTracks.map((song) => {
                                const isCurrent = currentSong?.id === song.id;
                                return (
                                    <motion.div
                                        key={song.id}
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        onClick={() =>
                                            isCurrent
                                                ? togglePlay()
                                                : playSong(song, quickAccessTracks)
                                        }
                                        className={`group flex cursor-pointer items-center justify-between overflow-hidden rounded-lg border transition-colors ${
                                            isCurrent
                                                ? 'border-[#C6A875]/50 bg-[#C6A875]/15'
                                                : 'border-[#F5F0E8]/[0.08] bg-[#1E1E1E] hover:border-[#C6A875]/35'
                                        }`}
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="h-14 w-14 flex-shrink-0 overflow-hidden bg-[#111111]">
                                                {song.cover_url ? (
                                                    <img
                                                        src={song.cover_url}
                                                        alt={song.title}
                                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-[#F5F0E8]/35">
                                                        <Music2 className="h-5 w-5" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="min-w-0 pr-2">
                                                <p
                                                    className={`truncate text-xs font-bold ${
                                                        isCurrent
                                                            ? 'text-[#C6A875]'
                                                            : 'text-[#F5F0E8]'
                                                    }`}
                                                >
                                                    {song.title}
                                                </p>
                                                <p className="mt-0.5 truncate text-[11px] text-[#F5F0E8]/60">
                                                    {song.artists?.map((a) => a.name).join(', ') ||
                                                        'Curated by PulseStream'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="pr-3">
                                            <span
                                                className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#C6A875] text-[#111111] shadow-md transition-all duration-200 ${
                                                    isCurrent
                                                        ? 'scale-100 opacity-100'
                                                        : 'scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100'
                                                }`}
                                            >
                                                {isCurrent && isPlaying ? (
                                                    <Pause className="h-3.5 w-3.5 fill-current" />
                                                ) : (
                                                    <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                                                )}
                                            </span>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </motion.section>

                {/* 3. Curated Focus Asymmetric Bento Grid */}
                <motion.section variants={itemVariants} className="space-y-3.5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-2.5">
                            <h2 className="text-lg font-bold tracking-tight text-[#F5F0E8]">
                                Curated Focus
                            </h2>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-[#C6A875]/75">
                                EDITORIAL BATCH #09
                            </span>
                        </div>
                        <Link
                            href="/songs"
                            className="text-xs font-medium text-[#F5F0E8]/60 transition hover:text-[#C6A875]"
                        >
                            Show all &gt;
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        {/* Left 8-Col Spotlight Card */}
                        <div className="relative overflow-hidden rounded-2xl border border-[#F5F0E8]/[0.09] bg-[#1E1E1E] p-6 lg:col-span-8">
                            {/* Ambient Champagne Radial Glow */}
                            <motion.div
                                animate={{
                                    opacity: isSpotlightPlaying ? [0.22, 0.36, 0.22] : 0.16,
                                    scale: isSpotlightPlaying ? [1, 1.08, 1] : 1,
                                }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#C6A875]/30 blur-3xl"
                            />

                            <div className="relative z-10 flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
                                <div className="max-w-md space-y-3">
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A875]/40 bg-[#C6A875]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C6A875]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6A875]" />
                                        24-bit / 192kHz Direct Master
                                    </span>

                                    <h3 className="text-2xl font-extrabold tracking-tight text-[#F5F0E8]">
                                        {spotlightSong
                                            ? spotlightSong.title
                                            : 'Resonance In Monoliths'}
                                    </h3>

                                    <p className="text-xs leading-relaxed text-[#F5F0E8]/65">
                                        {spotlightSong
                                            ? `Mastered streaming showcase featuring ${
                                                  spotlightSong.artists
                                                      ?.map((a) => a.name)
                                                      .join(', ') || 'Independent Artists'
                                              }. Warm low-end decay with microscopic harmonic detail.`
                                            : 'Mastered specifically for open-back acoustic monitor setups. Warm low-end decay with microscopic harmonic detail.'}
                                    </p>

                                    <div className="flex items-center gap-2.5 pt-2">
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.96 }}
                                            type="button"
                                            onClick={handleSpotlightPlay}
                                            disabled={!spotlightSong}
                                            className="inline-flex items-center gap-2 rounded-full bg-[#C6A875] px-5 py-2 text-xs font-bold text-[#111111] shadow-[0_0_24px_rgba(198,168,117,0.28)] transition hover:bg-[#D4B886] disabled:opacity-40"
                                        >
                                            {isSpotlightPlaying ? (
                                                <>
                                                    <Pause className="h-3.5 w-3.5 fill-current" />
                                                    Pause Stream
                                                </>
                                            ) : (
                                                <>
                                                    <Play className="h-3.5 w-3.5 fill-current" />
                                                    Listen Now
                                                </>
                                            )}
                                        </motion.button>

                                        {spotlightSong && (
                                            <button
                                                type="button"
                                                onClick={() => addToQueue(spotlightSong)}
                                                title="Add to queue"
                                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F0E8]/[0.15] bg-[#111111] text-[#F5F0E8]/80 transition hover:border-[#C6A875] hover:text-[#C6A875]"
                                            >
                                                <Plus className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-3 font-mono text-[11px] text-[#F5F0E8]/50">
                                        <span>
                                            {popularSongs.length} Tracks •{' '}
                                            {spotlightSong
                                                ? formatDuration(spotlightSong.duration)
                                                : '0:00'}
                                        </span>
                                        <span className="text-[#C6A875]">● Live Bitstream</span>
                                    </div>
                                </div>

                                {/* Right Spotlight Artwork */}
                                <div className="mx-auto h-36 w-36 flex-shrink-0 overflow-hidden rounded-xl border border-[#F5F0E8]/[0.12] bg-[#111111] shadow-2xl sm:mx-0">
                                    {spotlightSong?.cover_url ? (
                                        <img
                                            src={spotlightSong.cover_url}
                                            alt={spotlightSong.title}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-[#C6A875]/60">
                                            <Disc3
                                                className={`h-12 w-12 ${
                                                    isSpotlightPlaying ? 'animate-spin' : ''
                                                }`}
                                                style={{ animationDuration: '8s' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right 4-Col Continuous Bitstream Live Visualizer Card */}
                        <div className="flex flex-col justify-between rounded-2xl border border-[#F5F0E8]/[0.09] bg-[#1E1E1E] p-5 lg:col-span-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#C6A875]">
                                        PULSE MASTER RADIO
                                    </p>
                                    <h3 className="mt-1 text-base font-bold text-[#F5F0E8]">
                                        Continuous Bitstream
                                    </h3>
                                </div>
                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        isPlaying
                                            ? 'bg-[#C6A875] shadow-[0_0_10px_#C6A875]'
                                            : 'bg-[#F5F0E8]/30'
                                    }`}
                                />
                            </div>

                            {/* Interactive Reactive Visualizer Box */}
                            <div className="my-4 rounded-xl border border-[#F5F0E8]/[0.07] bg-[#111111] p-3.5">
                                <div className="mb-3 flex items-center justify-between font-mono text-[10px]">
                                    <span className="text-[#F5F0E8]/50">
                                        Dynamic Range Compression
                                    </span>
                                    <span className="text-[#C6A875]">-14.2 LUFS</span>
                                </div>

                                <div className="flex h-12 items-end justify-between gap-1">
                                    {VISUALIZER_BARS.map((height, i) => (
                                        <motion.span
                                            key={i}
                                            animate={
                                                isPlaying
                                                    ? {
                                                          scaleY: [
                                                              height * 0.35,
                                                              height,
                                                              height * 0.5,
                                                              height * 0.9,
                                                          ],
                                                      }
                                                    : { scaleY: height * 0.45 }
                                            }
                                            transition={
                                                isPlaying
                                                    ? {
                                                          duration: 0.7 + (i % 5) * 0.14,
                                                          repeat: Infinity,
                                                          repeatType: 'mirror',
                                                          ease: 'easeInOut',
                                                      }
                                                    : { duration: 0.4 }
                                            }
                                            style={{ originY: 1 }}
                                            className={`h-full flex-1 rounded-sm ${
                                                i >= 2 && i <= 10
                                                    ? 'bg-[#C6A875]'
                                                    : 'bg-[#F5F0E8]/20'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold text-[#F5F0E8]">
                                        {currentSong ? currentSong.title : 'Copenhagen Soundwalks'}
                                    </p>
                                    <p className="font-mono text-[10px] text-[#F5F0E8]/50">
                                        {isPlaying
                                            ? 'Streaming Node #01 • Active'
                                            : 'Live from Node #01 • Ready'}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        popularSongs.length > 0 &&
                                        playSong(popularSongs[0], popularSongs)
                                    }
                                    title="Start Bitstream Radio"
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5F0E8]/[0.12] bg-[#111111] text-[#F5F0E8]/80 transition hover:border-[#C6A875] hover:text-[#C6A875]"
                                >
                                    <Radio className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* 4. Trending Releases (5-Column Album Showcase) */}
                {featuredAlbums.length > 0 && (
                    <motion.section variants={itemVariants} className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold tracking-tight text-[#F5F0E8]">
                                    Trending Releases
                                </h2>
                                <p className="text-xs text-[#F5F0E8]/55">
                                    Refreshed hourly across lossless audio networks
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Link
                                    href="/albums"
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/70 hover:border-[#C6A875]/40 hover:text-[#F5F0E8]"
                                >
                                    <ChevronLeft className="h-3.5 w-3.5" />
                                </Link>
                                <Link
                                    href="/albums"
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5F0E8]/[0.1] bg-[#1E1E1E] text-[#F5F0E8]/70 hover:border-[#C6A875]/40 hover:text-[#F5F0E8]"
                                >
                                    <ChevronRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {featuredAlbums.slice(0, 5).map((album) => (
                                <AlbumCard key={album.id} album={album} />
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* 5. Trending Master Tracks (Audiophile Data Table) */}
                <motion.section variants={itemVariants} className="space-y-3">
                    <div className="rounded-2xl border border-[#F5F0E8]/[0.08] bg-[#1E1E1E] p-4 sm:p-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-[#C6A875]" />
                                <h2 className="text-base font-bold text-[#F5F0E8]">
                                    Trending Master Tracks
                                </h2>
                            </div>
                            <span className="font-mono text-[11px] text-[#F5F0E8]/55">
                                Codec: <span className="text-[#C6A875]">FLAC 96kHz</span>
                            </span>
                        </div>

                        {/* Table Column Headers */}
                        <div className="mb-2 hidden items-center gap-3.5 border-b border-[#F5F0E8]/[0.08] px-3 pb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F5F0E8]/45 md:flex">
                            <span className="w-7 text-center">#</span>
                            <span className="w-10" />
                            <span className="flex-1">Title</span>
                            <span className="w-1/4">Album / Project</span>
                            <span className="hidden lg:inline-block lg:w-24">Bitrate</span>
                            <span className="w-24 text-right">Actions</span>
                            <span className="w-12 text-right">Time</span>
                        </div>

                        {filteredMasterTracks.length > 0 ? (
                            <div className="space-y-1">
                                {filteredMasterTracks.map((song, idx) => (
                                    <SongRow
                                        key={song.id}
                                        song={song}
                                        index={idx}
                                        songList={filteredMasterTracks}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-dashed border-[#F5F0E8]/[0.15] py-10 text-center text-xs text-[#F5F0E8]/50">
                                No tracks found in this category yet.
                            </div>
                        )}
                    </div>
                </motion.section>

                {/* 6. Featured Artists Spotlight */}
                {artists.length > 0 && (
                    <motion.section variants={itemVariants} className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold tracking-tight text-[#F5F0E8]">
                                Verified Master Artists
                            </h2>
                            <Link
                                href="/artists"
                                className="text-xs font-medium text-[#F5F0E8]/60 hover:text-[#C6A875]"
                            >
                                See All &gt;
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                            {artists.map((artist) => (
                                <ArtistCard key={artist.id} artist={artist} />
                            ))}
                        </div>
                    </motion.section>
                )}
            </motion.div>
        </>
    );
}