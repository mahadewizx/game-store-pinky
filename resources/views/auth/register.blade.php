<x-guest-layout>
    <style>
        /* Reset & Base */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; font-family: 'Poppins', sans-serif; }
        body {
            background: #ffe4e9; /* soft pink */
            display: flex; justify-content: center; align-items: center;
            padding: 1rem;
        }

        /* Register Container */
        .register-container {
            width: 100%; max-width: 420px;
            padding: 2.5rem 2rem;
            background: #ffffff; /* clean white */
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(216, 27, 96, 0.1);
            color: #333;
            animation: fadeInUp 0.6s ease-out;
        }

        /* Heading */
        .register-container h2 {
            font-size: 1.875rem;
            color: #d81b60; /* deep pink */
            font-weight: 700;
            text-align: center;
            margin-bottom: 1.5rem;
        }

        /* Labels & Inputs */
        .register-container label {
            display: block;
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
            color: #555;
        }
        .register-container input[type="text"],
        .register-container input[type="email"],
        .register-container input[type="password"] {
            width: 100%;
            padding: 0.75rem 1rem;
            margin-bottom: 1rem;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: #fafafa;
            color: #333;
            transition: border-color 0.2s, background 0.2s;
        }
        .register-container input:focus {
            border-color: #d81b60;
            background: #fff0f6;
            outline: none;
        }

        /* Error Message */
        .error-message {
            color: #e91e63;
            font-size: 0.8rem;
            margin-top: -0.5rem;
            margin-bottom: 1rem;
        }

        /* Register Button */
        .btn-register {
            width: 100%;
            padding: 0.75rem 0;
            background: #d81b60;
            color: #fff;
            border: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .btn-register:hover {
            transform: scale(1.02);
            box-shadow: 0 0 20px rgba(216, 27, 96, 0.4);
            background: #e91e63;
        }

        /* Footer */
        .form-footer {
            margin-top: 1.25rem;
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

        /* Animation */
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>

    <div class="register-container">
        <form method="POST" action="{{ route('register') }}" novalidate>
            @csrf
            <h2>Daftar Pinky Playland</h2>

            <!-- Validation Errors -->
            <x-auth-validation-errors class="mb-4" :errors="$errors" />

            <!-- Name -->
            <div>
                <label for="name">Nama Lengkap</label>
                <input id="name" type="text" name="name" value="{{ old('name') }}" required autofocus autocomplete="name" />
                <x-input-error :messages="$errors->get('name')" class="error-message" />
            </div>

            <!-- Email -->
            <div>
                <label for="email">Email</label>
                <input id="email" type="email" name="email" value="{{ old('email') }}" required autocomplete="username" />
                <x-input-error :messages="$errors->get('email')" class="error-message" />
            </div>

            <!-- Password -->
            <div>
                <label for="password">Password</label>
                <input id="password" type="password" name="password" required autocomplete="new-password" />
                <x-input-error :messages="$errors->get('password')" class="error-message" />
            </div>

            <!-- Confirm Password -->
            <div>
                <label for="password_confirmation">Konfirmasi Password</label>
                <input id="password_confirmation" type="password" name="password_confirmation" required autocomplete="new-password" />
                <x-input-error :messages="$errors->get('password_confirmation')" class="error-message" />
            </div>

            <!-- Register Button -->
            <button type="submit" class="btn-register">Daftar</button>

            <!-- Login Link -->
            <div class="form-footer">
                Sudah punya akun? <a href="{{ route('login') }}">Masuk di sini</a>
            </div>
        </form>
    </div>
</x-guest-layout>
