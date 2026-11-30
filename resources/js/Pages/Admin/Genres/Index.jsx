import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminGenresIndex({ genres = [] }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        color: '#1E3264',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/genres', {
            onSuccess: () => reset('name'),
        });
    };

    const handleDelete = (genre) => {
        if (confirm(`Delete genre "${genre.name}"?`)) {
            router.delete(`/admin/genres/${genre.id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manage Genres" />

            <div className="space-y-8 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Manage Genres</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Organize music categories and their card accent colors.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Add Genre Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5"
                    >
                        <h2 className="text-base font-bold text-white">Add Genre</h2>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Genre Name *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g. Synthwave"
                                className="mt-1 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-300">
                                Card Accent Color
                            </label>
                            <div className="mt-1 flex items-center gap-3">
                                <input
                                    type="color"
                                    value={data.color}
                                    onChange={(e) => setData('color', e.target.value)}
                                    className="h-10 w-14 cursor-pointer rounded border border-zinc-700 bg-zinc-900 p-1"
                                />
                                <span className="text-xs font-mono text-zinc-400">{data.color}</span>
                            </div>
                            {errors.color && (
                                <p className="mt-1 text-xs text-rose-400">{errors.color}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            <Plus className="h-4 w-4" />
                            Save Genre
                        </button>
                    </form>

                    {/* Genre List */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
                        {genres.map((genre) => (
                            <div
                                key={genre.id}
                                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        style={{ backgroundColor: genre.color || '#1E3264' }}
                                        className="h-8 w-8 rounded-lg"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            {genre.name}
                                        </p>
                                        <p className="text-xs text-zinc-400">
                                            {genre.songs_count} tracks
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(genre)}
                                    className="rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}