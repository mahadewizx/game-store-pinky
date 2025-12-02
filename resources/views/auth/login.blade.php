<x-guest-layout>
    <style>
        /* Global Reset & Font */
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; font-family: 'Poppins', sans-serif; }

        body {
            background: #ffe4e9; /* soft pink background */
            display: flex; justify-content: center; align-items: center;
        }

        /* Login Container */
        .login-container {
            width: 100%; max-width: 400px;
            padding: 40px 32px;
            background: #ffffff; /* clean white */
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            color: #333;
            animation: fadeInUp 0.8s ease-out;
        }

        /* Title */
        .login-container h2 {
            font-size: 2rem;
            color: #d81b60; /* deep pink */
            font-weight: 700;
            text-align: center;
            margin-bottom: 24px;
        }

        /* Labels & Inputs */
        .login-container label {
            display: block;
            font-size: 0.9rem;
            margin-bottom: 6px;
            color: #555;
        }
        .login-container input[type="email"],
        .login-container input[type="password"] {
            width: 100%;
            padding: 12px 14px;
            margin-bottom: 16px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: #fafafa;
            color: #333;
            outline: none;
            transition: border-color 0.2s, background 0.2s;
        }
        .login-container input:focus {
            border-color: #d81b60;
            background: #fff0f6;
        }

        /* Error Message */
        .error-message {
            color: #e91e63;
            font-size: 0.8rem;
            margin-top: -12px;
            margin-bottom: 12px;
        }

        /* Remember & Forgot */
        .options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            font-size: 0.9rem;
            color: #555;
        }
        .options label {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .options input[type="checkbox"] {
            accent-color: #d81b60;
        }
        .forgot-password {
            color: #d81b60;
            text-decoration: none;
        }
        .forgot-password:hover {
            text-decoration: underline;
            color: #ad1457;
        }

        /* Login Button */
        .btn-login {
            width: 100%;
            padding: 12px 0;
            background: #d81b60;
            color: #fff;
            border: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .btn-login:hover {
            transform: scale(1.02);
            box-shadow: 0 0 20px rgba(216, 27, 96, 0.4);
            background: #e91e63;
        }

        /* Footer */
        .form-footer {
            margin-top: 20px;
            text-align: center;
            font-size: 0.9rem;
            color: #555;
        }
        .form-footer a {
            color: #d81b60;
            font-weight: 600;
            text-decoration: none;
        }
        .form-footer a:hover {
            text-decoration: underline;
            color: #ad1457;
        }

        /* Animations */
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>

    <div class="login-container">
        <form method="POST" action="{{ route('login') }}" novalidate>
            @csrf
            <h2>Login Pinky Playland</h2>

            <!-- Session Status -->
            <x-auth-session-status class="mb-4" :status="session('status')" />

            <!-- Email -->
            <div>
                <label for="email">Email</label>
                <input id="email" type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="username" />
                <x-input-error :messages="$errors->get('email')" class="error-message" />
            </div>

            <!-- Password -->
            <div>
                <label for="password">Password</label>
                <input id="password" type="password" name="password" required autocomplete="current-password" />
                <x-input-error :messages="$errors->get('password')" class="error-message" />
            </div>

            {{-- <!-- Remember Me & Forgot -->
            <div class="options">
                <label for="remember_me">
                    <input id="remember_me" type="checkbox" name="remember" /> Remember Me
                </label>
                @if(Route::has('password.request'))
                    <a href="{{ route('password.request') }}" class="forgot-password">Forgot?</a>
                @endif
            </div> --}}

            <!-- Login Button -->
            <button type="submit" class="btn-login">Login</button>

            <!-- Register Link -->
            <div class="form-footer">
                Belum punya akun? <a href="{{ route('register') }}">Daftar Sekarang</a>
            </div>
        </form>
    </div>
</x-guest-layout>
