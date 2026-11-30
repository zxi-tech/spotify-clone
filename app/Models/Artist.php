<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class Artist extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'bio',
        'image_path',
    ];

    protected $appends = [
        'image_url',
    ];

    public function getImageUrlAttribute(): ?string
    {
        return $this->image_path ? Storage::url($this->image_path) : null;
    }

    public function albums(): HasMany
    {
        return $this->hasMany(Album::class)->orderByDesc('release_year');
    }

    public function songs(): BelongsToMany
    {
        return $this->belongsToMany(Song::class, 'artist_song')
            ->withPivot('is_primary')
            ->withTimestamps();
    }
}