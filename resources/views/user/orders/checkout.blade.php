@extends('layouts.app')

@section('title', 'Checkout')

@section('content')
<!-- AOS & SweetAlert -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
    });

    // Optional: button animation
    function animateButton(e) {
        const btn = e.target;
        btn.classList.add('scale-95');
        setTimeout(() => btn.classList.remove('scale-95'), 150);
    }
</script>

<div class="container mx-auto px-6 py-14 max-w-4xl" data-aos="fade-up">
    <div class="bg-white rounded-3xl shadow-2xl border border-pink-200 p-10 md:p-14">
        <h2 class="text-5xl font-extrabold text-pink-600 mb-10 text-center">💳 Checkout Pembayaran</h2>

        @if(session('error'))
            <div class="bg-red-50 border border-red-300 text-red-700 px-6 py-4 rounded-xl mb-8 text-lg">
                {{ session('error') }}
            </div>
        @endif

        <form action="{{ route('cart.checkout') }}" method="POST" class="space-y-8 text-lg" onsubmit="animateButton(event)">
            @csrf

            <!-- Payment Method -->
            <div>
                <label for="payment_method" class="block font-semibold text-gray-700 mb-3 text-xl">
                    Metode Pembayaran
                </label>
                <select name="payment_method" id="payment_method"
                    class="w-full rounded-xl border border-pink-300 bg-pink-50 text-gray-800 px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-400">
                    <option value="">-- Pilih Metode --</option>
                    <option value="gopay" {{ old('payment_method') == 'gopay' ? 'selected' : '' }}>GoPay</option>
                    <option value="dana"  {{ old('payment_method') == 'dana'  ? 'selected' : '' }}>Dana</option>
                    <option value="ovo"   {{ old('payment_method') == 'ovo'   ? 'selected' : '' }}>OVO</option>
                </select>
                @error('payment_method')
                    <p class="text-red-500 text-base mt-2">{{ $message }}</p>
                @enderror
            </div>

            <!-- Payment Number -->
            <div>
                <label for="payment_number" class="block font-semibold text-gray-700 mb-3 text-xl">
                    Nomor Pembayaran
                </label>
                <input type="text" id="payment_number" name="payment_number"
                    value="{{ old('payment_number', '08889618054') }}"
                    class="w-full rounded-xl border border-pink-300 bg-pink-50 text-gray-800 px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="08xxxxxxxxxx">
                @error('payment_number')
                    <p class="text-red-500 text-base mt-2">{{ $message }}</p>
                @enderror
            </div>

            <!-- Summary -->
            <div>
                <h3 class="text-2xl font-bold text-pink-600 mb-4">🛒 Ringkasan Pesanan</h3>
                <div class="bg-pink-50 rounded-2xl border border-pink-300">
                    <ul class="text-gray-800 text-lg">
                        @foreach($cartItems as $order)
                            <li class="px-6 py-4 flex justify-between border-b border-pink-200">
                                <span>{{ $order->game->title }}</span>
                                <span class="font-semibold">Rp {{ number_format($order->game->price, 0, ',', '.') }}</span>
                            </li>
                        @endforeach
                        <li class="px-6 py-4 flex justify-between font-bold text-pink-700 bg-pink-100 text-xl">
                            <span>Total</span>
                            <span>
                                Rp {{ number_format($cartItems->sum(fn($order) => $order->game->price), 0, ',', '.') }}
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Submit Button -->
            <div class="pt-6">
                <button type="submit"
                    class="w-full bg-gradient-to-r from-pink-500 to-pink-400 hover:from-pink-600 hover:to-pink-500 text-white py-4 rounded-2xl text-xl font-bold shadow-lg transform transition duration-300 active:scale-95">
                    Konfirmasi Pembayaran
                </button>
            </div>
        </form>
    </div>
</div>
@endsection
