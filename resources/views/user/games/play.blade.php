{{-- resources/views/user/games/play.blade.php --}}
@extends('layouts.app')

@section('title', "Mainkan: {$game->title}")

@section('content')
    <style>
        html, body {
            height: 100%;
            margin: 0;
            padding: 0;
            overflow: hidden;
            background: #000;
        }

        .game-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10;
        }

        .fullscreen-game {
            width: 100%;
            height: 100%;
            border: none;
        }

        .back-button {
            position: absolute;
            top: 1rem;
            left: 1rem;
            z-index: 50;
            background-color: #ffb600;
            color: #000;
            padding: 0.5rem 1.25rem;
            font-weight: 600;
            border-radius: 0.5rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            transition: background-color 0.3s ease;
            text-decoration: none;
        }

        .back-button:hover {
            background-color: #e6a800;
        }

        .standalone-box {
            max-width: 600px;
            margin: 5rem auto;
            background: #1f2937;
            padding: 2rem;
            border-radius: 1rem;
            color: white;
            text-align: center;
        }

        .download-btn {
            background-color: #ffb600;
            color: #000;
            font-weight: 600;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-top: 1rem;
        }

        .download-btn:hover {
            background-color: #e6a800;
        }
    </style>

    @if($gameType === 'webgl')
        <div class="game-container">
            <a href="{{ route('user.games.index') }}" class="back-button">← Kembali</a>
            <iframe 
                src="{{ asset($gameIndex) }}" 
                class="fullscreen-game"
                allow="autoplay; fullscreen; clipboard-write"
                sandbox="allow-forms allow-pointer-lock allow-popups allow-same-origin allow-scripts allow-modals"
            ></iframe>
        </div>

    @elseif($gameType === 'standalone')
        <div class="standalone-box">
            <h2 class="text-2xl font-bold text-yellow mb-4">Unduh Game: {{ $game->title }}</h2>
            <p class="mb-2">Game ini hanya tersedia dalam versi <strong>Standalone (Windows)</strong>.</p>
            <a href="{{ asset($exePath) }}" class="download-btn" download>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M8 12l4 4m0 0l4-4m-4 4V4" />
                </svg>
                Unduh untuk Windows
            </a>
            <p class="text-sm text-gray-400 mt-3">
                Jalankan file <strong>{{ basename($exePath) }}</strong> setelah diunduh.
            </p>
        </div>
    @else
        <div class="text-center text-red-500 py-16">
            <p>Tipe game tidak dikenali atau tidak didukung.</p>
        </div>
    @endif
@endsection
