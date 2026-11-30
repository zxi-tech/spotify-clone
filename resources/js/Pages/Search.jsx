import { Head, Link, router } from '@inertiajs/react';
import { Search as SearchIcon } from 'lucide-react';
import { useState } from 'react';
import AlbumCard from '../Components/Music/AlbumCard';
import ArtistCard from '../Components/Music/ArtistCard';
import SongRow from '../Components/Music/SongRow';

export default function Search({ filters, songs = [], artists = [], albums = [], genres = [] }) {
    const [query, setQuery] = useState(filters?.q || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        router.get('/search', { q: query }, { preserveState: true, replace: true });
    };

    const hasQuery = Boolean(filters?.q && filters.q.trim() !== '');
    const hasResults = songs.length > 0 || artists.length > 0 || albums.length > 0;

    return (
        <>
            <Head title={hasQuery ? `Search: ${filters.q}` : 'Search'} />

            <div className="space-y-8 pb-8">
                {/* Search Box */}
                <form onSubmit={handleSubmit} className="relative max-w-xl">
                    <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="What do you want to listen to?"
                        className="w-full rounded-full border border-zinc-700 bg-zinc-900 py-3 pl-12 pr-5 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                </form>

                {!hasQuery ? (
                    <section>
                        <h2 className="mb-4 text-lg font-bold text-white">Browse All Genres</h2>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                            {genres.map((genre) => (
                                <Link
                                    key={genre.id}
                                    href={`/genres/${genre.slug}`}
                                    style={{ backgroundColor: genre.color || '#1E3264' }}
                                    className="rounded-xl p-5 font-bold text-white transition hover:brightness-110"
                                >
                                    {genre.name}
                                </Link>
                            ))}
                        </div>
                    </section>
                ) : !hasResults ? (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center">
                        <p className="text-base font-semibold text-zinc-200">
                            No results found for "{filters.q}"
                        </p>
                        <p className="mt-1 text-sm text-zinc-500">
                            Try searching with different keywords for songs, artists, or albums.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {songs.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-lg font-bold text-white">Tracks</h2>
                                <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                                    {songs.map((song, idx) => (
                                        <SongRow
                                            key={song.id}
                                            song={song}
                                            index={idx}
                                            songList={songs}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {artists.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-lg font-bold text-white">Artists</h2>
                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                                    {artists.map((artist) => (
                                        <ArtistCard key={artist.id} artist={artist} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {albums.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-lg font-bold text-white">Albums</h2>
                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                                    {albums.map((album) => (
                                        <AlbumCard key={album.id} album={album} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}