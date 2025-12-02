<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>@yield('title', 'Pinky Land')</title>

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        :root {
            --pink-light: #fce4ec;
            --pink-primary: #f48fb1;
            --pink-dark: #e91e63;
            --text-light: #fff;
            --text-dark: #333;
        }

        body {
            font-family: 'Poppins', sans-serif;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            background-color: #fff;
        }

        a {
            color: var(--pink-dark);
            text-decoration: none;
            transition: all 0.3s ease;
        }

        a:hover,
        a:focus {
            color: var(--pink-primary);
            outline: none;
        }

        header {
            background: linear-gradient(90deg, var(--pink-light), var(--pink-primary));
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }

        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 60px;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-weight: 900;
            font-size: 1.5rem;
            color: var(--pink-dark);
        }

        .logo svg {
            width: 28px;
            height: 28px;
            fill: var(--pink-dark);
            transition: transform 0.3s ease;
        }

        .logo:hover svg {
            transform: rotate(-10deg) scale(1.1);
        }

        ul.menu {
            display: flex;
            gap: 1.8rem;
            align-items: center;
            list-style: none;
            margin: 0;
            padding: 0;
        }

        ul.menu li a,
        ul.menu li button {
            font-weight: 600;
            color: var(--text-dark);
            padding: 6px 8px;
            border-radius: 5px;
            background: transparent;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.3rem;
            font-size: 1rem;
        }

        ul.menu li a.active,
        ul.menu li a:hover,
        ul.menu li button:hover {
            background-color: var(--pink-light);
            color: var(--pink-dark);
        }

        .badge {
            position: absolute;
            top: -6px;
            right: -8px;
            background-color: #ff4d6d;
            color: white;
            font-size: 0.7rem;
            font-weight: 700;
            padding: 2px 6px;
            border-radius: 9999px;
            min-width: 18px;
            height: 18px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        main.content {
            flex-grow: 1;
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 1.5rem;
        }

        footer {
            text-align: center;
            padding: 1.5rem 1rem;
            background-color: var(--pink-primary);
            color: var(--text-light);
            font-size: 0.9rem;
            font-weight: 600;
        }

        form button {
            background: none;
            border: none;
            padding: 0;
            font: inherit;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <header>
        <nav class="container" aria-label="Primary Navigation">
            <a href="{{ url('/') }}" class="logo" aria-label="Pinky Land Home">
                <!-- Game Controller Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 17H7a2 2 0 01-2-2v-2m0 0V9a2 2 0 012-2h2m0 0h6m0 0h2a2 2 0 012 2v2m0 0v2a2 2 0 01-2 2h-2" />
                </svg>
                <span>Pinky Land</span>
            </a>

            <ul class="menu" role="menubar">
                @guest
                    <li><a href="{{ route('login') }}" class="{{ request()->routeIs('login') ? 'active' : '' }}">Login</a></li>
                    <li><a href="{{ route('register') }}" class="{{ request()->routeIs('register') ? 'active' : '' }}">Register</a></li>
                @else
                    <li><a href="{{ route('home') }}" class="{{ request()->routeIs('home') ? 'active' : '' }}">Home</a></li>
                    <li><a href="{{ route('user.games.index') }}" class="{{ request()->routeIs('user.games.*') ? 'active' : '' }}">Daftar Game</a></li>

                    <li style="position: relative;">
                        <a href="{{ route('cart.index') }}" class="{{ request()->routeIs('cart.*') ? 'active' : '' }}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.58l1.54-8.29H6"></path>
                            </svg>
                            Cart
                            @if(isset($cartCount) && $cartCount > 0)
                                <span class="badge">{{ $cartCount }}</span>
                            @endif
                        </a>
                    </li>

                    <li><a href="{{ route('orders.index') }}" class="{{ request()->routeIs('orders.*') ? 'active' : '' }}">My Games</a></li>
                    <li><a href="{{ route('history.index') }}" class="{{ request()->routeIs('history.*') ? 'active' : '' }}">History</a></li>

                    <li>|</li>
                    <li style="font-weight: 700; color: var(--pink-dark);">{{ Auth::user()->name }}</li>
                    <li>
                        <form id="logout-form" method="POST" action="{{ route('logout') }}">
                            @csrf
                            <button type="button" id="logout-btn">Logout</button>
                        </form>
                    </li>
                @endguest
            </ul>
        </nav>
    </header>

    <main class="content" role="main">
        @yield('content')
    </main>

    {{-- SweetAlert2 --}}
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

    {{-- Flash Message --}}
    @if(session('success'))
        <script>
            Swal.fire({
                icon: 'success',
                title: 'Sukses',
                text: '{{ session("success") }}',
                background: '#fff0f5',
                color: '#000',
                confirmButtonColor: '#f48fb1'
            });
        </script>
    @endif
    @if(session('error'))
        <script>
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: '{{ session("error") }}',
                background: '#fff0f5',
                color: '#000',
                confirmButtonColor: '#f48fb1'
            });
        </script>
    @endif

    {{-- SweetAlert Logout --}}
    <script>
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function () {
                Swal.fire({
                    title: 'Logout?',
                    text: "Apakah kamu yakin ingin keluar?",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#e91e63',
                    cancelButtonColor: '#6c757d',
                    confirmButtonText: 'Ya, Logout',
                    cancelButtonText: 'Batal',
                    background: '#fff0f5'
                }).then((result) => {
                    if (result.isConfirmed) {
                        document.getElementById('logout-form').submit();
                    }
                });
            });
        }
    </script>

</body>
</html>
