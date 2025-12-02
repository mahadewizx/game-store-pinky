@extends('layouts.admin')

@section('title', 'Tambah Game Cantik')

@section('header', '✨ Tambah Game Baru')

@section('content')
    <div class="max-w-2xl mx-auto bg-pink-50 p-6 rounded-xl shadow-lg overflow-y-auto max-h-screen">
        <h2 class="text-3xl text-pink-600 font-bold mb-6">Form Tambah Game </h2>

        @if($errors->any())
            <div class="bg-pink-300 text-pink-900 p-4 rounded mb-6">
                <ul class="list-disc list-inside">
                    @foreach($errors->all() as $err)
                        <li>{{ $err }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form action="{{ route('games.store') }}" method="POST" enctype="multipart/form-data" class="space-y-5">
            @csrf

            <div>
                <label for="title" class="block text-pink-700 font-semibold mb-2">Judul Game </label>
                <input type="text" name="title" id="title" value="{{ old('title') }}"
                       class="w-full px-4 py-3 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300"
                       required>
            </div>

            <div>
                <label for="description" class="block text-pink-700 font-semibold mb-2">Deskripsi </label>
                <textarea name="description" id="description" rows="4" placeholder="Deskripsi singkat game"
                          class="w-full px-4 py-3 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300 resize-none">{{ old('description') }}</textarea>
            </div>

            <div>
                <label for="price" class="block text-pink-700 font-semibold mb-2">Harga (Rp) </label>
                <input type="number" name="price" id="price" value="{{ old('price', 0) }}"
                       class="w-full px-4 py-3 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300"
                       required>
            </div>

            <div>
                <label for="category_id" class="block text-pink-700 font-semibold mb-2">Kategori </label>
                <select name="category_id" id="category_id"
                        class="w-full px-4 py-3 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300"
                        required>
                    <option value="" disabled selected>-- Pilih Kategori --</option>
                    @foreach($categories as $cat)
                        <option value="{{ $cat->id }}" {{ old('category_id') == $cat->id ? 'selected' : '' }}>
                            {{ $cat->name }}
                        </option>
                    @endforeach
                </select>
            </div>

            <div>
                <label for="image" class="block text-pink-700 font-semibold mb-2">Gambar Game </label>
                <input type="file" name="image" id="image" accept="image/*"
                       class="w-full text-pink-700 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300 py-3 px-4"
                       required>
            </div>

            <div>
                <label for="zip_file" class="block text-pink-700 font-semibold mb-2">File ZIP Game </label>
                <input type="file" name="zip_file" id="zip_file" accept=".zip"
                       class="w-full text-pink-700 rounded-lg border border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-300 py-3 px-4"
                       required>
            </div>

            <div class="flex space-x-4">
                <button type="submit" class="bg-pink-500 hover:bg-pink-600 text-white font-bold px-6 py-3 rounded-full shadow transition">
                    Simpan 
                </button>
                <a href="{{ route('games.index') }}" class="bg-pink-200 hover:bg-pink-300 text-pink-700 font-semibold px-6 py-3 rounded-full shadow transition flex items-center justify-center">
                    Batal 
                </a>
            </div>
        </form>
    </div>
@endsection
