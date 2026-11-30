import { Head, router, useForm } from '@inertiajs/react';
import { Mic2, Plus, Trash2 } from 'lucide-react';
import Pagination from '../../../Components/UI/Pagination';

export default function AdminArtistsIndex({ artists }) {
    const artistList = artists.data || [];

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        bio: '',
        image: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/artists', {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (artist) => {
        if (confirm(`Delete artist "${artist.name}"? Their albums and track links will also be removed.`)) {
            router.delete(`/admin/artists/${artist.id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manage Artists" />

            <div className="space-y-8 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Manage Artists</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Create and maintain artist profiles available for track uploads.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Create Artist Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5"
                    >
                        <h2 className="text-base font-bold text-white">Add New Artist</h2>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Artist Name *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g. Solar Drift"
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">Bio</label>
                            <textarea
                                rows={3}
                                value={data.bio}
                                onChange={(e) => setData('bio', e.target.value)}
                                placeholder="Short artist biography..."
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.bio && (
                                <p className="mt-1 text-xs text-rose-400">{errors.bio}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Profile Photo (Max 2MB)
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => setData('image', e.target.files[0] || null)}
                                className="mt-1 w-full text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-zinc-200 hover:file:bg-zinc-700"
                            />
                            {errors.image && (
                                <p className="mt-1 text-xs text-rose-400">{errors.image}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            <Plus className="h-4 w-4" />
                            Save Artist
                        </button>
                    </form>

                    {/* Artist List */}
                    <div className="lg:col-span-2">
                        <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-950/70">
                            {artistList.map((artist) => (
                                <div
                                    key={artist.id}
                                    className="flex items-center justify-between gap-4 p-4"
                                >
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-zinc-800">
                                            {artist.image_url ? (
                                                <img
                                                    src={artist.image_url}
                                                    alt={artist.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-zinc-500">
                                                    <Mic2 className="h-5 w-5" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {artist.name}
                                            </p>
                                            <p className="text-xs text-zinc-400">
                                                {artist.albums_count} albums • {artist.songs_count}{' '}
                                                tracks
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(artist)}
                                        className="rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <Pagination links={artists.links} />
                    </div>
                </div>
            </div>
        </>
    );
}