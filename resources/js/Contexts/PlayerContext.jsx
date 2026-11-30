import axios from 'axios';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const PlayerContext = createContext(null);

export function formatDuration(seconds) {
    if (!seconds || Number.isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PlayerProvider({ children }) {
    const audioRef = useRef(null);
    const trackedSongIdRef = useRef(null);

    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolumeState] = useState(0.8);
    const [isMuted, setIsMuted] = useState(false);
    const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'
    const [audioError, setAudioError] = useState(null);

    const currentSong = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

    // Load new audio source whenever currentSong changes
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (!currentSong) {
            audio.pause();
            audio.removeAttribute('src');
            setCurrentTime(0);
            setDuration(0);
            setAudioError(null);
            return;
        }

        setAudioError(null);
        setCurrentTime(0);
        setDuration(currentSong.duration || 0);
        audio.src = currentSong.audio_url;
        audio.load();

        if (isPlaying) {
            audio.play().catch(() => {
                setIsPlaying(false);
            });
        }

        // Record play count & listening history once per song load
        if (trackedSongIdRef.current !== currentSong.id) {
            trackedSongIdRef.current = currentSong.id;
            axios.post(`/songs/${currentSong.id}/play`).catch(() => {
                // Ignore tracking failures silently so playback is unaffected
            });
        }
    }, [currentSong?.id]);

    // Sync play/pause state with HTML5 Audio element
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !currentSong) return;

        if (isPlaying) {
            audio.play().catch(() => {
                setIsPlaying(false);
            });
        } else {
            audio.pause();
        }
    }, [isPlaying]);

    // Sync volume & mute state
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = isMuted ? 0 : volume;
    }, [volume, isMuted]);

    const playSong = (song, songList = null) => {
        if (songList && Array.isArray(songList) && songList.length > 0) {
            const idx = songList.findIndex((item) => item.id === song.id);
            setQueue(songList);
            setCurrentIndex(idx >= 0 ? idx : 0);
        } else {
            const existingIdx = queue.findIndex((item) => item.id === song.id);
            if (existingIdx >= 0) {
                setCurrentIndex(existingIdx);
            } else {
                const nextQueue = [...queue, song];
                setQueue(nextQueue);
                setCurrentIndex(nextQueue.length - 1);
            }
        }
        trackedSongIdRef.current = null;
        setIsPlaying(true);
    };

    const addToQueue = (song) => {
        setQueue((prev) => {
            if (prev.some((item) => item.id === song.id)) return prev;
            const updated = [...prev, song];
            if (currentIndex === -1) {
                setCurrentIndex(0);
            }
            return updated;
        });
    };

    const removeFromQueue = (indexToRemove) => {
        setQueue((prev) => {
            const updated = prev.filter((_, idx) => idx !== indexToRemove);
            if (updated.length === 0) {
                setCurrentIndex(-1);
                setIsPlaying(false);
            } else if (indexToRemove < currentIndex) {
                setCurrentIndex((idx) => idx - 1);
            } else if (indexToRemove === currentIndex) {
                setCurrentIndex((idx) => Math.min(idx, updated.length - 1));
            }
            return updated;
        });
    };

    const togglePlay = () => {
        if (!currentSong) return;
        setIsPlaying((prev) => !prev);
    };

    const playNext = () => {
        if (queue.length === 0) return;

        if (currentIndex + 1 < queue.length) {
            trackedSongIdRef.current = null;
            setCurrentIndex(currentIndex + 1);
            setIsPlaying(true);
        } else if (repeatMode === 'all') {
            trackedSongIdRef.current = null;
            setCurrentIndex(0);
            setIsPlaying(true);
        } else {
            setIsPlaying(false);
        }
    };

    const playPrevious = () => {
        if (queue.length === 0) return;

        // If more than 3 seconds elapsed, restart current track
        if (audioRef.current && audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0;
            setCurrentTime(0);
            return;
        }

        const prevIdx = currentIndex - 1 >= 0 ? currentIndex - 1 : queue.length - 1;
        trackedSongIdRef.current = null;
        setCurrentIndex(prevIdx);
        setIsPlaying(true);
    };

    const seekTo = (newTime) => {
        const audio = audioRef.current;
        if (!audio || !currentSong) return;

        const maxDuration = Number.isFinite(audio.duration) && audio.duration > 0
            ? audio.duration
            : duration;

        const clampedTime = Math.max(0, Math.min(newTime, maxDuration));
        audio.currentTime = clampedTime;
        setCurrentTime(clampedTime);
    };

    const setVolume = (newVolume) => {
        const clamped = Math.max(0, Math.min(1, newVolume));
        setVolumeState(clamped);
        if (clamped > 0 && isMuted) {
            setIsMuted(false);
        }
    };

    const toggleMute = () => {
        setIsMuted((prev) => !prev);
    };

    const cycleRepeatMode = () => {
        setRepeatMode((prev) => {
            if (prev === 'off') return 'all';
            if (prev === 'all') return 'one';
            return 'off';
        });
    };

    const handleEnded = () => {
        if (repeatMode === 'one' && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => setIsPlaying(false));
            return;
        }
        playNext();
    };

    return (
        <PlayerContext.Provider
            value={{
                queue,
                currentSong,
                currentIndex,
                isPlaying,
                currentTime,
                duration,
                volume,
                isMuted,
                repeatMode,
                audioError,
                playSong,
                addToQueue,
                removeFromQueue,
                togglePlay,
                playNext,
                playPrevious,
                seekTo,
                setVolume,
                toggleMute,
                cycleRepeatMode,
            }}
        >
            <audio
                ref={audioRef}
                preload="metadata"
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => {
                    if (!Number.isNaN(e.currentTarget.duration)) {
                        setDuration(e.currentTarget.duration);
                    }
                }}
                onEnded={handleEnded}
                onError={() => {
                    setIsPlaying(false);
                    setAudioError('Audio file unavailable or unsupported format.');
                }}
            />
            {children}
        </PlayerContext.Provider>
    );
}

export function usePlayer() {
    const context = useContext(PlayerContext);
    if (!context) {
        throw new Error('usePlayer must be used within a PlayerProvider');
    }
    return context;
}