import { Head, Link, useForm } from '@inertiajs/react';
import { Globe, ListMusic, Lock, Plus } from 'lucide-react';

export default function PlaylistsIndex({ playlists = [] }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        description: '',
        is_public: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/playlists', {
            onSuccess: () => reset(),
        });
    };

    return (
        <>
            <Head title="My Playlists" />

            <div className="space-y-8 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">My Playlists</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Organize your favorite tracks into custom collections.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Create Playlist Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5"
                    >
                        <h2 className="text-base font-bold text-white">Create New Playlist</h2>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Playlist Name *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g. Deep Focus Mix"
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Description (Optional)
                            </label>
                            <textarea
                                rows={3}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="What is the mood of this playlist?"
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.description && (
                                <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
                            )}
                        </div>

                        <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                            <input
                                type="checkbox"
                                checked={data.is_public}
                                onChange={(e) => setData('is_public', e.target.checked)}
                                className="rounded border-zinc-700 bg-zinc-900 text-emerald-500 focus:ring-emerald-500"
                            />
                            Make this playlist public
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            <Plus className="h-4 w-4" />
                            Create Playlist
                        </button>
                    </form>

                    {/* Playlists Grid */}
                    <div className="lg:col-span-2">
                        {playlists.length > 0 ? (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {playlists.map((playlist) => (
                                    <Link
                                        key={playlist.id}
                                        href={`/playlists/${playlist.id}`}
                                        className="group flex items-start gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 transition hover:border-zinc-700 hover:bg-zinc-900"
                                    >
                                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600/30 to-zinc-800 text-emerald-400">
                                            <ListMusic className="h-7 w-7" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-base font-bold text-white group-hover:text-emerald-400">
                                                {playlist.name}
                                            </h3>
                                            {playlist.description && (
                                                <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                                                    {playlist.description}
                                                </p>
                                            )}
                                            <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500">
                                                <span>{playlist.songs_count} tracks</span>
                                                <span>•</span>
                                                <span className="inline-flex items-center gap-1">
                                                    {playlist.is_public ? (
                                                        <>
                                                            <Globe className="h-3 w-3" /> Public
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Lock className="h-3 w-3" /> Private
                                                        </>
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                                You haven't created any playlists yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}