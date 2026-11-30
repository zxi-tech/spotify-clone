import { Head } from '@inertiajs/react';
import ArtistCard from '../../Components/Music/ArtistCard';
import Pagination from '../../Components/UI/Pagination';

export default function ArtistsIndex({ artists }) {
    const artistList = artists.data || [];

    return (
        <>
            <Head title="Artists" />

            <div className="space-y-6 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Artists</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Discover creators and musicians streaming on the platform.
                    </p>
                </div>

                {artistList.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {artistList.map((artist) => (
                            <ArtistCard key={artist.id} artist={artist} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        No artists found.
                    </div>
                )}

                <Pagination links={artists.links} />
            </div>
        </>
    );
}