import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Disc3, Play } from 'lucide-react';

export default function AlbumCard({ album }) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
            <Link
                href={`/albums/${album.slug}`}
                className="group flex flex-col rounded-xl border border-[#F5F0E8]/[0.07] bg-[#1E1E1E] p-3 transition-colors duration-200 hover:border-[#C6A875]/45"
            >
                <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-[#111111] shadow-lg">
                    {album.cover_url ? (
                        <img
                            src={album.cover_url}
                            alt={album.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#111111] text-[#F5F0E8]/35">
                            <Disc3 className="h-10 w-10 transition-transform duration-500 group-hover:rotate-45" />
                        </div>
                    )}

                    {/* Hover Play Badge */}
                    <div className="absolute bottom-2.5 right-2.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#C6A875] text-[#111111] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                        <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                    </div>
                </div>

                <h3 className="truncate text-[13px] font-bold text-[#F5F0E8] transition-colors group-hover:text-[#C6A875]">
                    {album.title}
                </h3>

                <p className="mt-0.5 truncate text-xs text-[#F5F0E8]/60">
                    {album.artist?.name || 'Various Artists'}
                </p>

                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#C6A875]/80">
                    {album.release_year || '2026'} • ALBUM
                </p>
            </Link>
        </motion.div>
    );
}