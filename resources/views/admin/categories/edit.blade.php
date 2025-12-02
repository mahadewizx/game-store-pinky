@extends('layouts.admin')

@section('title', '💅 Edit Kategori')
@section('header', '🎀 Edit Kategori Cantik')

@section('content')
    <div class="max-w-lg mx-auto bg-pink-100/50 p-6 rounded-2xl shadow-lg ring-2 ring-pink-300">
        <h2 class="text-2xl text-pink-600 font-bold mb-4 flex items-center gap-2">
            🎨 Form Edit Kategori
        </h2>

        @if($errors->any())
            <div class="bg-red-200 text-red-800 p-4 rounded-lg mb-4 border border-red-300">
                <ul class="list-disc list-inside space-y-1 text-sm">
                    @foreach($errors->all() as $err)
                        <li>⚠️ {{ $err }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form action="{{ route('categories.update', $category->id) }}" method="POST" enctype="multipart/form-data" class="space-y-5">
            @csrf
            @method('PUT')

            <div>
                <label for="name" class="block text-pink-700 font-medium mb-1">🧸 Nama Kategori</label>
                <input type="text" name="name" id="name" value="{{ old('name', $category->name) }}"
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    required />
            </div>

            <div>
                <label for="description" class="block text-pink-700 font-medium mb-1">📝 Deskripsi</label>
                <textarea name="description" id="description" rows="4"
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Tulis deskripsi yang cantik~">{{ old('description', $category->description) }}</textarea>
            </div>

            <div>
                <label for="image" class="block text-pink-700 font-medium mb-1">🖼️ Gambar Kategori (Opsional)</label>
                <input type="file" name="image" id="image" accept="image/*"
                    class="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400" />
                
                @if ($category->image)
                    <div class="mt-3">
                        <p class="text-pink-700 text-sm mb-1">✨ Gambar saat ini:</p>
                        <img src="{{ asset('storage/' . $category->image) }}" alt="{{ $category->name }}"
                            class="w-32 h-32 object-cover rounded-lg border border-pink-300 shadow-sm">
                    </div>
                @endif
            </div>

            <div class="flex gap-3">
                <button type="submit" class="px-6 py-2 bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition duration-150 ease-in-out">
                    💾 Update
                </button>
                <a href="{{ route('categories.index') }}" class="px-6 py-2 bg-purple-400 text-white font-semibold rounded-full hover:bg-purple-500 transition duration-150 ease-in-out">
                    ❌ Batal
                </a>
            </div>
        </form>
    </div>
@endsection
