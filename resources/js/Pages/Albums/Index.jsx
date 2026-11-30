import { Head } from '@inertiajs/react';
import AlbumCard from '../../Components/Music/AlbumCard';
import Pagination from '../../Components/UI/Pagination';

export default function AlbumsIndex({ albums }) {
    const albumList = albums.data || [];

    return (
        <>
            <Head title="Albums" />

            <div className="space-y-6 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Albums</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Browse full releases and EPs from featured artists.
                    </p>
                </div>

                {albumList.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {albumList.map((album) => (
                            <AlbumCard key={album.id} album={album} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        No albums available yet.
                    </div>
                )}

                <Pagination links={albums.links} />
            </div>
        </>
    );
}