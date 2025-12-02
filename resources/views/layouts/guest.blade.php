<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />

    <title>{{ config('app.name', 'Pinky Playland') }}</title>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet" />

    <!-- Vite -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        /* Reset & Font */
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        html, body {
            height: 100%;
            font-family: 'Poppins', sans-serif;
            background: #ffe4e9; /* soft pink background */
            color: #333;
        }

        /* Overlay (opsional untuk efek lembut) */
        .overlay {
            position: fixed;
            inset: 0;
            background: rgba(255, 182, 193, 0.6); /* light pink overlay */
            z-index: 0;
        }

        /* Container Tengah */
        .auth-container {
            position: relative;
            z-index: 1;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }

        /* Kartu Otentikasi */
        .auth-card {
            width: 100%;
            max-width: 400px;
            padding: 2rem;
            border-radius: 16px;
            background: #ffffff; /* clean white */
            box-shadow: 0 8px 30px rgba(216, 27, 96, 0.1); /* soft pink shadow */
            color: #333;
            text-align: center;
            animation: fadeInUp 0.6s ease-out;
        }

        .auth-card h1 {
            font-size: 1.8rem;
            margin-bottom: 1.5rem;
            color: #d81b60; /* deep pink */
        }

        /* Animasi Masuk */
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="overlay"></div>

    <div class="auth-container">
        <div class="auth-card">
            {{ $slot }}
        </div>
    </div>
</body>
</html>
