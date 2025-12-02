@extends('layouts.admin')

@section('title', '🌸 Tambah Kategori')
@section('header', '🌷 Tambah Kategori Baru')

@section('content')
    <div class="max-w-2xl mx-auto bg-pink-200/30 p-6 rounded-2xl shadow-lg ring-2 ring-pink-300">
        <h2 class="text-2xl text-pink-600 font-bold mb-4 flex items-center gap-2">
            💖 Form Tambah Kategori
        </h2>

        @if($errors->any())
            <div class="bg-red-200 text-red-900 p-4 rounded-lg mb-4 border border-red-300">
                <ul class="list-disc list-inside space-y-1 text-sm">
                    @foreach($errors->all() as $err)
                        <li>🚨 {{ $err }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form action="{{ route('categories.store') }}" method="POST" enctype="multipart/form-data" class="space-y-5">
            @csrf

            <div>
                <label for="name" class="block text-pink-700 font-medium mb-1">🌸 Nama Kategori</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value="{{ old('name') }}"
                    required
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Contoh: Game Edukasi"
                />
            </div>

            <div>
                <label for="description" class="block text-pink-700 font-medium mb-1">📝 Deskripsi (Opsional)</label>
                <textarea
                    id="description"
                    name="description"
                    rows="3"
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Tulis deskripsi singkat yang menggemaskan~"
                >{{ old('description') }}</textarea>
            </div>

            <div>
                <label for="image" class="block text-pink-700 font-medium mb-1">🖼️ Gambar Kategori (Opsional)</label>
                <input
                    type="file"
                    id="image"
                    name="image"
                    accept="image/*"
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
            </div>

            <div class="flex gap-3">
                <button type="submit" class="px-6 py-2 bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition duration-150 ease-in-out">
                    💾 Simpan
                </button>
                <a href="{{ route('categories.index') }}" class="px-6 py-2 bg-purple-400 text-white font-semibold rounded-full hover:bg-purple-500 transition duration-150 ease-in-out">
                    ❌ Batal
                </a>
            </div>
        </form>
    </div>
@endsection
