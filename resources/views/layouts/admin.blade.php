<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>@yield('title', 'Admin • GameStore')</title>

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        .bg-pinky      { background-color: #fdf2f8; }
        .bg-pink-soft  { background-color: #fce4ec; }
        .bg-pink-dark  { background-color: #f06292; }
        .bg-pink-hover { background-color: #f8bbd0; }

        .text-pink-dark { color: #c2185b; }
        .text-pink      { color: #f06292; }
        .text-white-soft { color: #fffafc; }

        .hover\:bg-pink-hover:hover { background-color: #f8bbd0; }
        .sidebar-shadow {
            box-shadow: 4px 0 10px rgba(255, 182, 193, 0.3);
        }

        .rounded-super {
            border-radius: 1.5rem;
        }
    </style>
</head>
<body class="bg-pinky text-gray-800 min-h-screen overflow-x-hidden">

    {{-- Header --}}
    <header class="bg-white shadow sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            {{-- Brand --}}
            <div class="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h18v18H3V3z" />
                </svg>
                <div class="leading-tight">
                    <div class="text-sm text-pink-600 font-bold">Pinky Land</div>
                    <div class="text-xs text-gray-500">Admin</div>
                </div>
            </div>

            {{-- Navigation --}}
            <nav class="flex space-x-4">
                @php
                    $navLink = 'text-gray-700 hover:text-pink-600 transition px-3 py-2 rounded-md text-sm font-medium';
                    $active = 'bg-pink-500 text-white shadow px-3 py-2 rounded-md text-sm font-medium';
                @endphp

                <a href="{{ route('admin.home') }}" class="{{ request()->routeIs('admin.home') ? $active : $navLink }}">
                    Dashboard
                </a>
                <a href="{{ route('categories.index') }}" class="{{ request()->routeIs('categories.*') ? $active : $navLink }}">
                    Kategori
                </a>
                <a href="{{ route('games.index') }}" class="{{ request()->routeIs('games.*') ? $active : $navLink }}">
                    Game
                </a>
                <a href="{{ route('admin.transactions.index') }}" class="{{ request()->routeIs('admin.transactions.*') ? $active : $navLink }}">
                    Transaksi
                </a>
            </nav>

            {{-- User Info --}}
            <div class="flex items-center space-x-4">
                <span class="text-sm text-gray-600">
                    {{ Auth::user()->name ?? 'Administrator' }}
                </span>

                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit"
                            class="inline-flex items-center px-3 py-2 bg-pink-500 text-white text-sm rounded hover:bg-pink-600 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M17 16l4-4m0 0l-4-4M7 12h14" />
                        </svg>
                        Logout
                    </button>
                </form>
            </div>
        </div>
    </header>

    {{-- Main Content --}}
    <main class="max-w-7xl mx-auto px-6 py-6">
        @yield('content')
    </main>

    {{-- SweetAlert2 --}}
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    @if(session('success'))
        <script>
            Swal.fire({
                icon: 'success',
                title: 'Sukses 💖',
                text: '{{ session("success") }}',
                background: '#fdf2f8',
                color: '#c2185b'
            });
        </script>
    @endif
    @if(session('error'))
        <script>
            Swal.fire({
                icon: 'error',
                title: 'Oops 😢',
                text: '{{ session("error") }}',
                background: '#fdf2f8',
                color: '#d32f2f'
            });
        </script>
    @endif
</body>
</html>
