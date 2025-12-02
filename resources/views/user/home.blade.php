@extends('layouts.app')

@section('content')
<!-- SweetAlert2 & AOS -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
    });
</script>

<style>
    :root {
        --pink: #f48fb1;
        --light-pink: #fce4ec;
        --dark-pink: #e91e63;
        --yellow: #ffc107;
        --text-dark: #333;
        --bg: #fff8fb;
    }

    body {
        background-color: var(--bg);
        font-family: 'Poppins', sans-serif;
        color: var(--text-dark);
    }

    .page-container {
        padding: 3rem 1.5rem;
        max-width: 1200px;
        margin: 0 auto;
    }

    .hero-section {
        text-align: center;
        margin-bottom: 2.5rem;
    }

    .hero-section h1 {
        font-size: 2.75rem;
        font-weight: 700;
        color: var(--pink);
    }

    .hero-section span {
        color: var(--yellow);
    }

    .hero-section p {
        font-size: 1.125rem;
        margin-top: 0.75rem;
    }

    .btn-group {
        display: flex;
        justify-content: center;
        gap: 1.2rem;
        margin-bottom: 2.5rem;
    }

    .btn-pinky, .btn-darkpink {
        padding: 0.6rem 1.4rem;
        font-weight: 600;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(244, 143, 177, 0.3);
        text-decoration: none;
        transition: all 0.3s ease;
        color: #fff;
    }

    .btn-pinky {
        background-color: var(--pink);
    }

    .btn-darkpink {
        background-color: var(--dark-pink);
    }

    .btn-pinky:hover, .btn-darkpink:hover {
        transform: translateY(-3px);
        box-shadow: 0 4px 16px rgba(244, 143, 177, 0.5);
    }

    .categories-header,
    .games-header {
        font-size: 2rem;
        font-weight: bold;
        text-align: center;
        color: var(--yellow);
        margin-bottom: 1rem;
    }

    .categories-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 1.2rem;
        margin-bottom: 3rem;
    }

    .category-card {
        background: linear-gradient(to right, var(--light-pink), var(--pink));
        border-radius: 14px;
        padding: 1rem;
        text-align: center;
        color: var(--text-dark);
        box-shadow: 0 4px 12px rgba(244, 143, 177, 0.2);
        transition: transform 0.2s ease;
    }

    .category-card:hover {
        transform: scale(1.03);
    }

    .category-card.inactive {
        opacity: 0.5;
        pointer-events: none;
    }

    .category-icon {
        width: 60px;
        height: 60px;
        margin: 0 auto 0.5rem;
        border-radius: 50%;
        overflow: hidden;
        background: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .category-icon img {
        max-width: 100%;
        max-height: 100%;
        object-fit: cover;
    }

    .category-label {
        font-weight: 600;
        font-size: 1rem;
    }

    /* Horizontal Scroll Game Grid */
    .games-grid {
        display: flex;
        gap: 1.5rem;
        overflow-x: auto;
        padding-bottom: 1rem;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
    }

    .game-card {
        background: #fff;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 8px 20px rgba(244, 143, 177, 0.2);
        transition: transform 0.3s ease;
        min-width: 250px;
        flex: 0 0 auto;
        scroll-snap-align: start;
    }

    .game-card:hover {
        transform: translateY(-6px);
    }

    .game-img-wrapper {
        height: 160px;
        overflow: hidden;
        position: relative;
    }

    .game-img-wrapper img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
    }

    .game-card:hover .game-img-wrapper img {
        transform: scale(1.1);
    }

    .game-category-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        background: var(--yellow);
        padding: 5px 10px;
        border-radius: 10px;
        font-size: 0.75rem;
        font-weight: 700;
        color: #000;
    }

    .game-info {
        padding: 1rem;
    }

    .game-title {
        font-size: 1.15rem;
        font-weight: bold;
        margin-bottom: 1rem;
    }

    .btn-detail {
        background-color: var(--pink);
        color: #fff;
        padding: 0.5rem 1rem;
        border-radius: 10px;
        font-weight: 600;
        display: inline-block;
        text-decoration: none;
        transition: background 0.3s ease;
    }

    .btn-detail:hover {
        background-color: var(--dark-pink);
    }

    .empty-state {
        text-align: center;
        color: #999;
        font-size: 1.25rem;
        padding: 3rem 0;
    }

    @media (max-width: 640px) {
        .hero-section h1 {
            font-size: 2rem;
        }

        .categories-grid {
            grid-template-columns: 1fr;
        }

        .games-grid {
            flex-direction: row;
            overflow-x: scroll;
        }
    }
</style>

<main class="page-container">
    {{-- Hero --}}
    <section class="hero-section" data-aos="fade-down">
        <h1>Selamat Datang, <span>{{ Auth::user()->name }}</span>!</h1>
        <p>
            Jelajahi koleksi game terbaik kami. Mulai petualangan seru hanya di <strong style="color: var(--pink)">Pinky Land</strong>.
        </p>
    </section>

    {{-- Navigation --}}
    <nav class="btn-group" data-aos="fade-up">
        <a href="{{ route('user.games.index') }}" class="btn-pinky">🎮 Lihat Game</a>
        <a href="{{ route('orders.history') }}" class="btn-darkpink">🧾 Riwayat</a>
    </nav>

    {{-- Categories --}}
    <section data-aos="fade-up">
        <h2 class="categories-header">Kategori</h2>
        <div class="categories-grid">
            <a href="{{ route('user.home') }}">
                <div class="category-card {{ is_null($selectedCategory) ? '' : 'inactive' }}">
                    <div class="category-icon"><span>All</span></div>
                    <div class="category-label">Semua</div>
                </div>
            </a>
            @foreach ($categories as $category)
                <a href="{{ route('user.home.byCategory', $category->id) }}">
                    <div class="category-card {{ optional($selectedCategory)->id === $category->id ? '' : 'inactive' }}">
                        <div class="category-icon">
                            @if($category->image)
                                <img src="{{ asset('storage/' . $category->image) }}" alt="{{ $category->name }}">
                            @else
                                <span>?</span>
                            @endif
                        </div>
                        <div class="category-label">{{ $category->name }}</div>
                    </div>
                </a>
            @endforeach
        </div>
    </section>

    {{-- Games --}}
    <section data-aos="fade-up">
        <h2 class="games-header">{{ optional($selectedCategory)->name ? "Kategori: {$selectedCategory->name}" : 'Game Populer' }}</h2>
        @if($games->isNotEmpty())
            <div class="games-grid">
                @foreach($games as $game)
                    <article class="game-card">
                        <div class="game-img-wrapper">
                            <img src="{{ $game->image_url }}" alt="Gambar game {{ $game->title }}">
                            <span class="game-category-badge">{{ $game->category->name }}</span>
                        </div>
                        <div class="game-info">
                            <h3 class="game-title" title="{{ $game->title }}">{{ $game->title }}</h3>
                            <a href="{{ route('user.games.show', $game->id) }}" class="btn-detail">Lihat Detail</a>
                        </div>
                    </article>
                @endforeach
            </div>
        @else
            <div class="empty-state">Belum ada game dalam kategori ini 😔</div>
        @endif
    </section>
</main>
@endsection
