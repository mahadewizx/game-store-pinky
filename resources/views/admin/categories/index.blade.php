{{-- resources/views/admin/categories/index.blade.php --}}
@extends('layouts.admin')

@section('title', '📚 Daftar Kategori Cantik')
@section('header', '🎀 Semua Kategori')

@section('content')
    {{-- Header dan Tombol Tambah --}}
    <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-pink-600">🌸 Daftar Kategori</h2>
        <a href="{{ route('categories.create') }}" class="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-5 py-2 rounded-full shadow transition duration-300">
            ➕ Tambah Kategori
        </a>
    </div>

    {{-- Alert Sukses --}}
    @if(session('success'))
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-4">
            <p class="font-semibold">✅ {{ session('success') }}</p>
        </div>
    @endif

    {{-- Tabel Kategori --}}
    <div class="overflow-x-auto">
        <table class="min-w-full bg-white rounded-2xl overflow-hidden shadow-md">
            <thead class="bg-pink-200 text-pink-900 text-left text-sm uppercase tracking-wider">
                <tr>
                    <th class="py-4 px-6">#</th>
                    <th class="py-4 px-6">Nama 🌼</th>
                    <th class="py-4 px-6">Deskripsi 📋</th>
                    <th class="py-4 px-6">Aksi 🎯</th>
                </tr>
            </thead>
            <tbody class="text-gray-700">
                @forelse($categories as $cat)
                    <tr class="border-b hover:bg-pink-50 transition">
                        <td class="py-4 px-6">{{ $loop->iteration + ($categories->currentPage()-1)*$categories->perPage() }}</td>
                        <td class="py-4 px-6 font-medium text-pink-700">{{ $cat->name }}</td>
                        <td class="py-4 px-6 text-sm">{{ Str::limit($cat->description, 50) }}</td>
                        <td class="py-4 px-6 flex gap-2 items-center">
                            <a href="{{ route('categories.edit', $cat->id) }}" class="text-blue-600 hover:underline flex items-center gap-1">
                                <i class="fas fa-edit"></i> Edit
                            </a>
                            <form action="{{ route('categories.destroy', $cat->id) }}" method="POST" onsubmit="return confirm('Yakin ingin menghapus kategori ini? 😢');" class="inline">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="text-red-600 hover:underline flex items-center gap-1">
                                    <i class="fas fa-trash-alt"></i> Hapus
                                </button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="4" class="py-6 px-6 text-center text-gray-500 italic">
                            Belum ada kategori~ 🌙
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    {{-- Pagination --}}
    <div class="mt-6">
        {{ $categories->links('pagination::tailwind') }}
    </div>
@endsection
