import { Link } from '@inertiajs/react';
import { Mic2 } from 'lucide-react';

export default function ArtistCard({ artist }) {
    return (
        <Link
            href={`/artists/${artist.slug}`}
            className="group flex flex-col items-center rounded-xl border border-zinc-800/60 bg-zinc-900/60 p-4 text-center transition-all hover:border-zinc-700 hover:bg-zinc-800/70"
        >
            <div className="mb-3.5 aspect-square w-28 overflow-hidden rounded-full border-2 border-zinc-800 bg-zinc-800 shadow-md transition group-hover:border-emerald-500/60">
                {artist.image_url ? (
                    <img
                        src={artist.image_url}
                        alt={artist.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-500">
                        <Mic2 className="h-10 w-10" />
                    </div>
                )}
            </div>

            <h3 className="w-full truncate text-sm font-semibold text-zinc-100 group-hover:text-emerald-400">
                {artist.name}
            </h3>

            <p className="mt-1 text-xs text-zinc-400">
                {artist.songs_count ?? 0} {artist.songs_count === 1 ? 'track' : 'tracks'}
            </p>
        </Link>
    );
}