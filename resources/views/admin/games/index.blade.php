{{-- resources/views/admin/games/index.blade.php --}}
@extends('layouts.admin')

@section('title', 'Daftar Game')
@section('header', 'Semua Game')

@section('content')
    {{-- Header dan Tombol Tambah --}}
    <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-pink-600">Daftar Game</h2>
        <a href="{{ route('games.create') }}" class="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-5 py-2 rounded-full shadow transition duration-300">
            Tambah Game
        </a>
    </div>

    {{-- Alert Sukses --}}
    @if(session('success'))
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-4">
            <p class="font-semibold">{{ session('success') }}</p>
        </div>
    @endif

    {{-- Tabel --}}
    <div class="overflow-x-auto">
        <table class="min-w-full bg-white rounded-2xl overflow-hidden shadow-md">
            <thead class="bg-pink-200 text-pink-900 text-left text-sm uppercase tracking-wider">
                <tr>
                    <th class="py-4 px-6">#</th>
                    <th class="py-4 px-6">Judul</th>
                    <th class="py-4 px-6">Kategori</th>
                    <th class="py-4 px-6">Harga</th>
                    <th class="py-4 px-6">ZIP</th>
                    <th class="py-4 px-6">Aksi</th>
                </tr>
            </thead>
            <tbody class="text-gray-700">
                @forelse($games as $game)
                    <tr class="border-b hover:bg-pink-50 transition">
                        <td class="py-4 px-6">{{ $loop->iteration + ($games->currentPage()-1)*$games->perPage() }}</td>
                        <td class="py-4 px-6 font-medium text-pink-700">{{ $game->title }}</td>
                        <td class="py-4 px-6">{{ $game->category->name }}</td>
                        <td class="py-4 px-6">Rp {{ number_format($game->price, 0, ',', '.') }}</td>
                        <td class="py-4 px-6">
                            @if($game->zip_path)
                                <a href="{{ asset('storage/' . $game->zip_path) }}" class="text-pink-600 hover:underline" target="_blank">Download</a>
                            @else
                                <span class="text-gray-400 italic">Tidak ada</span>
                            @endif
                        </td>
                        <td class="py-4 px-6 flex gap-2 items-center">

                            {{-- Tombol Edit --}}
                            <a href="{{ route('games.edit', $game->id) }}" class="text-blue-600 hover:underline flex items-center gap-1">
                                Edit
                            </a>

                            {{-- Tombol Hapus Pakai SweetAlert --}}
                            <form action="{{ route('games.destroy', $game->id) }}" method="POST" class="delete-form inline">
                                @csrf
                                @method('DELETE')
                                <button type="button" class="delete-btn text-red-600 hover:underline flex items-center gap-1">
                                    Hapus
                                </button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="py-6 px-6 text-center text-gray-500 italic">
                            Belum ada game.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    {{-- Pagination --}}
    <div class="mt-6">
        {{ $games->links('pagination::tailwind') }}
    </div>

    {{-- SweetAlert Script --}}
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

    <script>
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function () {

                let form = this.closest('.delete-form');

                Swal.fire({
                    title: 'Hapus Game?',
                    text: "Data game akan dihapus permanen.",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#e91e63',
                    cancelButtonColor: '#6c757d',
                    confirmButtonText: 'Hapus',
                    cancelButtonText: 'Batal',
                    background: '#fff0f5'
                }).then((result) => {
                    if (result.isConfirmed) {
                        form.submit();
                    }
                });

            });
        });
    </script>

@endsection
