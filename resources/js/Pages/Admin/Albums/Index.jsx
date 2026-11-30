import { Head, router, useForm } from '@inertiajs/react';
import { Disc3, Plus, Trash2 } from 'lucide-react';
import Pagination from '../../../Components/UI/Pagination';

export default function AdminAlbumsIndex({ albums, artists = [] }) {
    const albumList = albums.data || [];

    const { data, setData, post, processing, reset, errors } = useForm({
        artist_id: '',
        title: '',
        release_year: new Date().getFullYear(),
        cover: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/albums', {
            forceFormData: true,
            onSuccess: () => reset('title', 'cover'),
        });
    };

    const handleDelete = (album) => {
        if (confirm(`Delete album "${album.title}"? Tracks inside will become singles.`)) {
            router.delete(`/admin/albums/${album.id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manage Albums" />

            <div className="space-y-8 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Manage Albums</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Create albums and EPs associated with artists.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Create Album Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5"
                    >
                        <h2 className="text-base font-bold text-white">Add New Album</h2>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Artist *
                            </label>
                            <select
                                value={data.artist_id}
                                onChange={(e) => setData('artist_id', e.target.value)}
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            >
                                <option value="">Select Artist</option>
                                {artists.map((artist) => (
                                    <option key={artist.id} value={artist.id}>
                                        {artist.name}
                                    </option>
                                ))}
                            </select>
                            {errors.artist_id && (
                                <p className="mt-1 text-xs text-rose-400">{errors.artist_id}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Album Title *
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="e.g. Electric Dusk"
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-rose-400">{errors.title}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Release Year
                            </label>
                            <input
                                type="number"
                                value={data.release_year}
                                onChange={(e) => setData('release_year', e.target.value)}
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.release_year && (
                                <p className="mt-1 text-xs text-rose-400">{errors.release_year}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Cover Image (Max 2MB)
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => setData('cover', e.target.files[0] || null)}
                                className="mt-1 w-full text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-zinc-200 hover:file:bg-zinc-700"
                            />
                            {errors.cover && (
                                <p className="mt-1 text-xs text-rose-400">{errors.cover}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            <Plus className="h-4 w-4" />
                            Save Album
                        </button>
                    </form>

                    {/* Album List */}
                    <div className="lg:col-span-2">
                        <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-950/70">
                            {albumList.map((album) => (
                                <div
                                    key={album.id}
                                    className="flex items-center justify-between gap-4 p-4"
                                >
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                                            {album.cover_url ? (
                                                <img
                                                    src={album.cover_url}
                                                    alt={album.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-zinc-500">
                                                    <Disc3 className="h-5 w-5" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {album.title}
                                            </p>
                                            <p className="text-xs text-zinc-400">
                                                {album.artist?.name} •{' '}
                                                {album.release_year || 'N/A'} • {album.songs_count}{' '}
                                                tracks
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(album)}
                                        className="rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <Pagination links={albums.links} />
                    </div>
                </div>
            </div>
        </>
    );
}