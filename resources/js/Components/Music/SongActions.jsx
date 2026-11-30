import { router, usePage } from '@inertiajs/react';
import { Heart, ListPlus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function SongActions({ song }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const favoriteSongIds = props.auth?.favoriteSongIds || [];
    const userPlaylists = props.auth?.userPlaylists || [];
    const { addToQueue } = usePlayer();

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const isLiked = favoriteSongIds.includes(song.id);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };
        if (menuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [menuOpen]);

    const handleToggleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();
        router.post(`/favorites/${song.id}/toggle`, {}, { preserveScroll: true });
    };

    const handleAddToPlaylist = (playlistId) => {
        setMenuOpen(false);
        router.post(
            `/playlists/${playlistId}/songs`,
            { song_id: song.id },
            { preserveScroll: true },
        );
    };

    const handleAddToQueue = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToQueue(song);
    };

    return (
        <div className="relative flex items-center gap-1.5">
            {/* Add to Queue (Available for everyone) */}
            <button
                type="button"
                onClick={handleAddToQueue}
                title="Add to queue"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
                <ListPlus className="h-4 w-4" />
            </button>

            {user && (
                <>
                    {/* Favorite Toggle */}
                    <button
                        type="button"
                        onClick={handleToggleFavorite}
                        title={isLiked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}
                        className={`rounded-lg p-1.5 transition hover:bg-zinc-800 ${
                            isLiked ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'
                        }`}
                    >
                        <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    </button>

                    {/* Add to Playlist Dropdown */}
                    <div ref={menuRef} className="relative">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setMenuOpen((prev) => !prev);
                            }}
                            title="Add to playlist"
                            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                        >
                            <Plus className="h-4 w-4" />
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 top-9 z-30 w-52 rounded-xl border border-zinc-800 bg-zinc-950 p-1.5 shadow-2xl">
                                <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                                    Add to Playlist
                                </p>
                                {userPlaylists.length > 0 ? (
                                    <div className="max-h-48 overflow-y-auto">
                                        {userPlaylists.map((playlist) => (
                                            <button
                                                key={playlist.id}
                                                type="button"
                                                onClick={() => handleAddToPlaylist(playlist.id)}
                                                className="block w-full truncate rounded-lg px-2.5 py-2 text-left text-xs text-zinc-200 hover:bg-zinc-800"
                                            >
                                                {playlist.name}
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="px-2.5 py-2 text-xs text-zinc-500">
                                        No playlists yet. Create one in My Playlists.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}