@extends('layouts.app')

@section('title', 'My Games')

@section('content')
<!-- AOS -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({ duration: 700, easing: 'ease-in-out', once: true });
    });
</script>

<style>
    .horizontal-card {
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 6px 20px rgba(244, 143, 177, 0.1);
        display: flex;
        overflow: hidden;
        transition: transform 0.3s ease;
    }

    .horizontal-card:hover {
        transform: translateY(-4px);
    }

    .horizontal-img {
        width: 160px;
        height: 100%;
        object-fit: cover;
    }

    .horizontal-content {
        flex: 1;
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    .game-title {
        font-size: 1.25rem;
        font-weight: 700;
        color: #1f2937;
    }

    .game-description {
        font-size: 0.95rem;
        color: #555;
        margin: 0.4rem 0;
    }

    .game-price {
        color: #ec4899;
        font-weight: 700;
        font-size: 1rem;
    }

    .game-footer {
        text-align: right;
        margin-top: 0.75rem;
    }

    @media (max-width: 640px) {
        .horizontal-card {
            flex-direction: column;
        }

        .horizontal-img {
            width: 100%;
            height: 160px;
        }

        .game-footer {
            text-align: center;
        }
    }
</style>

<h2 class="text-4xl font-extrabold text-pink-600 mb-10 text-center" data-aos="fade-down">
    🎮 Game yang Kamu Miliki
</h2>

@if($orders->isEmpty())
    <div class="text-center text-gray-500 text-lg mt-12" data-aos="fade-up">
        Anda belum membeli game apapun.
    </div>
@else
    <div class="space-y-6">
        @foreach($orders as $order)
            <div class="horizontal-card" data-aos="fade-up">
                <img src="{{ $order->game->image_url }}" alt="{{ $order->game->title }}" class="horizontal-img">

                <div class="horizontal-content">
                    <div>
                        <h3 class="game-title">{{ $order->game->title }}</h3>
                        <p class="game-description">
                            {{ Str::limit($order->game->description, 80) }}
                        </p>
                        <p class="game-price">
                            Rp {{ number_format($order->game->price, 0, ',', '.') }}
                        </p>
                    </div>
                    <div class="game-footer">
                        <a href="{{ route('user.games.play', $order->game->id) }}"
                           class="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold text-sm px-5 py-2 rounded-lg shadow transition duration-300">
                            ▶️ Mainkan
                        </a>
                    </div>
                </div>
            </div>
        @endforeach
    </div>

    <div class="mt-10 text-center" data-aos="fade-up">
        {{ $orders->links() }}
    </div>
@endif
@endsection
