<?php

namespace App\Http\Controllers;

use App\Models\Song;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AudioStreamController extends Controller
{
    public function __invoke(Request $request, Song $song): StreamedResponse
    {
        Gate::authorize('view', $song);

        $disk = Storage::disk('public');

        if (! $song->audio_path || ! $disk->exists($song->audio_path)) {
            abort(404, 'Audio file not found.');
        }

        $fullPath = $disk->path($song->audio_path);
        $size = filesize($fullPath);
        $mimeType = $disk->mimeType($song->audio_path) ?: 'audio/mpeg';

        $start = 0;
        $end = $size - 1;
        $statusCode = 200;

        $headers = [
            'Content-Type' => $mimeType,
            'Accept-Ranges' => 'bytes',
            'Cache-Control' => 'public, max-age=3600',
        ];

        // Handle HTTP Range header for instant seeking/scrubbing
        if ($request->headers->has('Range')) {
            $rangeHeader = $request->header('Range');
            if (preg_match('/bytes=(\d*)-(\d*)/', $rangeHeader, $matches)) {
                $start = $matches[1] !== '' ? (int) $matches[1] : 0;
                $end = $matches[2] !== '' ? (int) $matches[2] : $size - 1;

                if ($start > $end || $start >= $size) {
                    return response()->stream(fn () => null, 416, [
                        'Content-Range' => "bytes */{$size}",
                    ]);
                }

                $end = min($end, $size - 1);
                $statusCode = 206;
                $headers['Content-Range'] = "bytes {$start}-{$end}/{$size}";
            }
        }

        $length = $end - $start + 1;
        $headers['Content-Length'] = $length;

        return response()->stream(function () use ($fullPath, $start, $length) {
            $handle = fopen($fullPath, 'rb');
            fseek($handle, $start);

            $bytesRemaining = $length;
            $chunkSize = 8192;

            while ($bytesRemaining > 0 && ! feof($handle)) {
                $readLength = min($chunkSize, $bytesRemaining);
                echo fread($handle, $readLength);
                flush();
                $bytesRemaining -= $readLength;
            }

            fclose($handle);
        }, $statusCode, $headers);
    }
}