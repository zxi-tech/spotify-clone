<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Artist;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArtistController extends Controller
{
    public function index(): Response
    {
        $artists = Artist::withCount(['songs', 'albums'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Admin/Artists/Index', [
            'artists' => $artists,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:artists,name'],
            'bio' => ['nullable', 'string', 'max:2000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ]);

        $imagePath = $request->hasFile('image')
            ? $request->file('image')->store('artists', 'public')
            : null;

        Artist::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'bio' => $validated['bio'] ?? null,
            'image_path' => $imagePath,
        ]);

        return back()->with('success', 'Artis berhasil ditambahkan.');
    }

    public function update(Request $request, Artist $artist): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('artists', 'name')->ignore($artist->id)],
            'bio' => ['nullable', 'string', 'max:2000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ]);

        $imagePath = $artist->image_path;
        if ($request->hasFile('image')) {
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = $request->file('image')->store('artists', 'public');
        }

        $artist->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'bio' => $validated['bio'] ?? null,
            'image_path' => $imagePath,
        ]);

        return back()->with('success', 'Data artis berhasil diperbarui.');
    }

    public function destroy(Artist $artist): RedirectResponse
    {
        if ($artist->image_path) {
            Storage::disk('public')->delete($artist->image_path);
        }

        $artist->delete();

        return back()->with('success', 'Artis berhasil dihapus.');
    }
}