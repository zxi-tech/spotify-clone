<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSongRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'album_id' => ['nullable', 'integer', 'exists:albums,id'],
            'genre_id' => ['nullable', 'integer', 'exists:genres,id'],
            'artist_ids' => ['required', 'array', 'min:1'],
            'artist_ids.*' => ['integer', 'distinct', 'exists:artists,id'],
            'audio' => ['required', 'file', 'mimes:mp3,wav,ogg,m4a', 'max:20480'], // Max 20MB
            'cover' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'], // Max 2MB
            'duration' => ['nullable', 'integer', 'min:1', 'max:36000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'artist_ids.required' => 'Pilih minimal satu artis untuk lagu ini.',
            'audio.mimes' => 'Format file audio harus berupa MP3, WAV, OGG, atau M4A.',
            'audio.max' => 'Ukuran file audio maksimal 20 MB.',
            'cover.max' => 'Ukuran gambar cover maksimal 2 MB.',
        ];
    }
}