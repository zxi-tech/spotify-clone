import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Image as ImageIcon, Music2, UploadCloud } from 'lucide-react';
import { formatDuration } from '../../Contexts/PlayerContext';

export default function SongCreate({ artists = [], albums = [], genres = [] }) {
    const { props } = usePage();
    const isAdmin = props.auth?.user?.is_admin;

    const { data, setData, post, processing, progress, errors } = useForm({
        title: '',
        album_id: '',
        genre_id: '',
        artist_ids: [],
        audio: null,
        cover: null,
        duration: 0,
    });

    const handleAudioChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setData('audio', file);

        // Auto-detect audio duration via browser Audio API
        const objectUrl = URL.createObjectURL(file);
        const audioEl = new Audio(objectUrl);
        audioEl.addEventListener('loadedmetadata', () => {
            const seconds = Math.round(audioEl.duration);
            if (!Number.isNaN(seconds) && seconds > 0) {
                setData((prev) => ({ ...prev, audio: file, duration: seconds }));
            }
            URL.revokeObjectURL(objectUrl);
        });
    };

    const toggleArtist = (artistId) => {
        const exists = data.artist_ids.includes(artistId);
        if (exists) {
            setData(
                'artist_ids',
                data.artist_ids.filter((id) => id !== artistId),
            );
        } else {
            setData('artist_ids', [...data.artist_ids, artistId]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/songs', {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Upload Music" />

            <div className="mx-auto max-w-2xl space-y-6 pb-10">
                <div>
                    <Link
                        href="/songs"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Library
                    </Link>
                    <h1 className="mt-2 text-2xl font-bold text-white">Upload New Track</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        {isAdmin
                            ? 'As an administrator, your uploaded tracks will be published immediately.'
                            : 'Submitted tracks will be reviewed by an administrator before appearing publicly.'}
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6"
                >
                    {/* Track Title */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-200">
                            Track Title <span className="text-rose-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="e.g. Midnight Horizon"
                            className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                        {errors.title && (
                            <p className="mt-1 text-xs text-rose-400">{errors.title}</p>
                        )}
                    </div>

                    {/* Multi-Select Artists */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-200">
                            Artists <span className="text-rose-400">*</span>
                            <span className="ml-2 text-xs font-normal text-zinc-500">
                                (First selected is primary artist)
                            </span>
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
                            {artists.length > 0 ? (
                                artists.map((artist) => {
                                    const selectedIndex = data.artist_ids.indexOf(artist.id);
                                    const isSelected = selectedIndex !== -1;

                                    return (
                                        <button
                                            key={artist.id}
                                            type="button"
                                            onClick={() => toggleArtist(artist.id)}
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                                                isSelected
                                                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                                                    : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                                            }`}
                                        >
                                            {artist.name}
                                            {selectedIndex === 0 && (
                                                <span className="rounded bg-zinc-950/20 px-1 text-[10px]">
                                                    Primary
                                                </span>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <p className="text-xs text-zinc-500">No artists available.</p>
                            )}
                        </div>
                        {errors.artist_ids && (
                            <p className="mt-1 text-xs text-rose-400">{errors.artist_ids}</p>
                        )}
                    </div>

                    {/* Album & Genre */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-zinc-200">
                                Album (Optional)
                            </label>
                            <select
                                value={data.album_id}
                                onChange={(e) => setData('album_id', e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            >
                                <option value="">Single (No Album)</option>
                                {albums.map((album) => (
                                    <option key={album.id} value={album.id}>
                                        {album.title} {album.artist ? `(${album.artist.name})` : ''}
                                    </option>
                                ))}
                            </select>
                            {errors.album_id && (
                                <p className="mt-1 text-xs text-rose-400">{errors.album_id}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-200">
                                Genre (Optional)
                            </label>
                            <select
                                value={data.genre_id}
                                onChange={(e) => setData('genre_id', e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            >
                                <option value="">Select Genre</option>
                                {genres.map((genre) => (
                                    <option key={genre.id} value={genre.id}>
                                        {genre.name}
                                    </option>
                                ))}
                            </select>
                            {errors.genre_id && (
                                <p className="mt-1 text-xs text-rose-400">{errors.genre_id}</p>
                            )}
                        </div>
                    </div>

                    {/* Audio File Input */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-200">
                            Audio File (MP3, WAV, OGG, M4A — Max 20MB){' '}
                            <span className="text-rose-400">*</span>
                        </label>
                        <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50 p-5 text-center transition hover:border-emerald-500/60 hover:bg-zinc-900">
                            <Music2 className="h-7 w-7 text-emerald-400" />
                            <span className="mt-2 text-sm font-medium text-zinc-200">
                                {data.audio ? data.audio.name : 'Choose audio file'}
                            </span>
                            <span className="mt-0.5 text-xs text-zinc-500">
                                {data.duration > 0
                                    ? `Detected duration: ${formatDuration(data.duration)}`
                                    : 'Click to browse from your computer'}
                            </span>
                            <input
                                type="file"
                                accept=".mp3,.wav,.ogg,.m4a,audio/*"
                                onChange={handleAudioChange}
                                className="hidden"
                            />
                        </label>
                        {errors.audio && (
                            <p className="mt-1 text-xs text-rose-400">{errors.audio}</p>
                        )}
                    </div>

                    {/* Cover Image Input */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-200">
                            Cover Artwork (Optional — JPG, PNG, WebP — Max 2MB)
                        </label>
                        <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50 px-4 py-3 text-sm transition hover:border-zinc-500">
                            <ImageIcon className="h-5 w-5 text-zinc-400" />
                            <span className="truncate text-zinc-300">
                                {data.cover
                                    ? data.cover.name
                                    : 'Select cover image (falls back to album cover if empty)'}
                            </span>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => setData('cover', e.target.files[0] || null)}
                                className="hidden"
                            />
                        </label>
                        {errors.cover && (
                            <p className="mt-1 text-xs text-rose-400">{errors.cover}</p>
                        )}
                    </div>

                    {/* Upload Progress */}
                    {progress && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Uploading...</span>
                                <span>{progress.percentage}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                                <div
                                    style={{ width: `${progress.percentage}%` }}
                                    className="h-full bg-emerald-500 transition-all"
                                />
                            </div>
                        </div>
                    )}

                    {/* Submit */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            <UploadCloud className="h-4 w-4" />
                            {processing ? 'Uploading Track...' : 'Submit Track'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}