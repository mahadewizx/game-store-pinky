{{-- resources/views/admin/home.blade.php --}}
@extends('layouts.admin')

@section('title', 'Dashboard Admin')
@section('header', 'Dashboard Admin')

@section('content')
    {{-- Import Animate.css dan Font Awesome --}}
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

    <style>
        body {
            background: linear-gradient(to bottom right, #fff0f6, #ffe6f0);
        }

        .text-pink-dark {
            color: #cc3366;
        }

        .text-soft-white {
            color: #fffafc;
        }

        .icon {
            font-size: 2.5rem;
        }

        .card {
            background: #f287b5;
            border-radius: 1rem;
            padding: 1.75rem;
            display: flex;
            align-items: center;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
            transition: all 0.3s ease-in-out;
        }

        .card:hover {
            transform: translateY(-5px) scale(1.03);
            background-color: #ec6c9d;
        }

        .card .text {
            margin-left: 1rem;
        }

        .card .text h3 {
            font-size: 1.25rem;
            font-weight: 600;
        }

        .card .text p {
            font-size: 2.25rem;
            font-weight: 800;
            margin-top: 0.25rem;
        }

        @media (max-width: 640px) {
            .icon {
                font-size: 2rem;
            }

            .card .text h3 {
                font-size: 1.1rem;
            }

            .card .text p {
                font-size: 1.8rem;
            }
        }
    </style>

    {{-- Header Welcome --}}
    <div class="text-center mb-10 animate__animated animate__fadeInDown">
        <h1 class="text-5xl font-extrabold text-pink-dark mb-2">
            🎀 Selamat Datang, {{ Auth::user()->name }}!
        </h1>
        <p class="text-lg text-pink-dark">Semoga harimu cerah dan penuh warna! 🌸</p>
    </div>

    {{-- Card Grid --}}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 px-4 sm:px-0 animate__animated animate__fadeInUp">
        {{-- Kategori Card --}}
        <a href="{{ route('categories.index') }}" class="card group">
            <i class="fas fa-tags text-soft-white icon"></i>
            <div class="text text-soft-white">
                <h3>Kategori</h3>
                <p>{{ $categoryCount ?? 0 }}</p>
            </div>
        </a>

        {{-- Game Card --}}
        <a href="{{ route('games.index') }}" class="card group">
            <i class="fas fa-gamepad text-soft-white icon"></i>
            <div class="text text-soft-white">
                <h3>Game</h3>
                <p>{{ $gameCount ?? 0 }}</p>
            </div>
        </a>
    </div>
@endsection
