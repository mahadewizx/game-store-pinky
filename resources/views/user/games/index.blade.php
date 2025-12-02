@extends('layouts.app')

@section('title', 'Daftar Game')

@section('content')
<!-- AOS -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({ duration: 600, easing: 'ease-out-cubic', once: true });
    });
</script>

<style>
    .scroll-container {
        display: flex;
        gap: 1.5rem;
        overflow-x: auto;
        padding-bottom: 1rem;
        scroll-snap-type: x mandatory;
    }

    .game-card {
        min-width: 260px;
        background: #fff;
        border-radius: 1rem;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        transition: transform .3s ease, box-shadow .3s ease;
        display: flex;
        flex-direction: column;
        scroll-snap-align: start;
        flex-shrink: 0;
    }

    .game-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .game-img {
        width: 100%;
        height: 12rem;
        background: #f3f4f6;
        overflow: hidden;
    }

    .game-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
    }

    .game-card:hover .game-img img {
        transform: scale(1.05);
    }

    .btn-icon {
        transition: transform .2s ease, color .2s ease;
    }

    .btn-icon:hover {
        transform: scale(1.2);
        color: #e91e63;
    }

    .card-footer {
        background-color: #f9fafb;
        padding: 0.75rem 1rem;
        border-top: 1px solid #e5e7eb;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .games-title {
        font-size: 2.5rem;
        font-weight: 800;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        color: #e91e63;
        margin-bottom: 1.25rem;
        text-align: center;
    }

    .scroll-container::-webkit-scrollbar {
        height: 8px;
    }

    .scroll-container::-webkit-scrollbar-thumb {
        background-color: #e91e63;
        border-radius: 4px;
    }

    .scroll-container::-webkit-scrollbar-track {
        background-color: #fce4ec;
    }

    .search-input {
        background: #fff;
        border: 2px solid #f8bbd0;
        color: #333;
        padding: 0.75rem 1rem;
        padding-right: 3rem;
        border-radius: 999px;
        width: 100%;
        box-shadow: 0 4px 12px rgba(233, 30, 99, 0.08);
        transition: all 0.3s ease;
    }

    .search-input:focus {
        outline: none;
        border-color: #ec407a;
        box-shadow: 0 0 0 3px rgba(244, 143, 177, 0.3);
    }

    .search-wrapper {
        position: relative;
        max-width: 480px;
        margin: 0 auto 2rem;
    }

    .search-wrapper svg {
        position: absolute;
        top: 50%;
        right: 1rem;
        transform: translateY(-50%);
        color: #ec407a;
    }
</style>

<h2 class="games-title" data-aos="fade-down">🎮 Daftar Game Terbaru</h2>

{{-- Search Bar --}}
<form action="{{ route('user.games.index') }}" method="GET" class="search-wrapper" data-aos="fade-down">
    <input type="text" name="search" value="{{ request('search') }}" class="search-input"
           placeholder="🔍 Cari judul game...">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
         viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"/>
    </svg>
</form>

{{-- Horizontal Scroll Game Cards --}}
<div class="scroll-container" data-aos="fade-up">
    @forelse($games as $game)
        <div class="game-card">
            <div class="game-img">
                @if($game->image_url)
                    <img src="{{ $game->image_url }}" alt="{{ $game->title }}">
                @endif
            </div>

            <div class="p-4 space-y-2">
                <h3 class="text-lg font-semibold text-gray-800 truncate">{{ $game->title }}</h3>
                <p class="text-gray-500 text-sm">{{ Str::limit($game->description, 60) }}</p>
                <p class="text-yellow-500 font-bold">Rp {{ number_format($game->price, 0, ',', '.') }}</p>
            </div>

            <div class="card-footer">
                <a href="{{ route('user.games.show', $game->id) }}"
                   class="text-sm font-medium text-pink-500 btn-icon hover:underline">Detail</a>

                @php
                    // Perubahan di sini: validasi hanya order completed saja
                    $bought = $game->orders()
                                   ->where('user_id', auth()->id())
                                   ->where('status', 'completed')
                                   ->exists();
                @endphp

                @if(! $bought)
                    <form action="{{ route('cart.add', $game->id) }}" method="POST">
                        @csrf
                        <button type="submit" class="btn-icon text-pink-500" title="Tambahkan ke keranjang">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5"
                                 fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 4m12-4l2 4m-6-4v6" />
                            </svg>
                        </button>
                    </form>
                @else
                    <span class="text-gray-400 text-sm">Sudah Dibeli</span>
                @endif
            </div>
        </div>
    @empty
        <p class="text-gray-500 text-center w-full">Belum ada game tersedia saat ini.</p>
    @endforelse
</div>

{{-- Pagination --}}
@if(method_exists($games, 'links'))
    <div class="mt-8 text-center" data-aos="fade-up">
        {{ $games->links() }}
    </div>
@endif
@endsection
