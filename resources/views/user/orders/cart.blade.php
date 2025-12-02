@extends('layouts.app')

@section('title', 'Keranjang Saya')

@section('content')
<!-- AOS -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    });
</script>

<div class="container mx-auto px-4 py-10">
    <h2 class="text-4xl font-extrabold text-pink-600 mb-10 tracking-tight text-center" data-aos="fade-down">
        🛒 Keranjang Belanja
    </h2>

    @if(session('success'))
        <div class="bg-green-100 text-green-700 border border-green-300 px-5 py-4 rounded-lg mb-6 shadow-sm" data-aos="fade">
            {{ session('success') }}
        </div>
    @endif
    @if(session('error'))
        <div class="bg-red-100 text-red-600 border border-red-300 px-5 py-4 rounded-lg mb-6 shadow-sm" data-aos="fade">
            {{ session('error') }}
        </div>
    @endif

    @if($cartItems->isEmpty())
        <div class="bg-pink-50 rounded-lg p-10 text-center shadow-md border border-pink-100" data-aos="zoom-in">
            <p class="text-pink-600 text-lg font-medium">Keranjang Anda kosong 💔</p>
            <a href="{{ route('user.games.index') }}"
               class="mt-4 inline-block bg-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-pink-600 transition duration-300">
                🎮 Lihat Daftar Game
            </a>
        </div>
    @else
        <div class="bg-white rounded-xl shadow-2xl overflow-x-auto border border-gray-200 p-6" data-aos="fade-up">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-pink-100">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-pink-700 uppercase">#</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-pink-700 uppercase">Game</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-pink-700 uppercase">Harga</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-pink-700 uppercase">Aksi</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-100">
                    @foreach($cartItems as $index => $order)
                        <tr class="hover:bg-pink-50 transition" data-aos="fade-right">
                            <td class="px-6 py-5 text-sm text-gray-700 font-medium">{{ $index + 1 }}</td>
                            <td class="px-6 py-5 flex items-center space-x-4">
                                <img src="{{ $order->game->image_url }}" alt="{{ $order->game->title }}" class="w-16 h-16 rounded-md object-cover shadow" />
                                <span class="text-gray-900 font-semibold">{{ $order->game->title }}</span>
                            </td>
                            <td class="px-6 py-5 text-sm text-pink-600 font-bold">
                                Rp {{ number_format($order->game->price, 0, ',', '.') }}
                            </td>
                            <td class="px-6 py-5">
                                <form action="{{ route('cart.remove', $order->id) }}" method="POST">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit"
                                            class="text-rose-500 hover:text-rose-600 transition duration-200"
                                            title="Hapus dari keranjang">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                                             viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                  d="M6 18L18 18M9 18V9m6 9V9M4 6h16M10 6V4h4v2" />
                                        </svg>
                                    </button>
                                </form>
                            </td>
                        </tr>
                    @endforeach

                    {{-- Total --}}
                    <tr class="bg-pink-50" data-aos="fade-left">
                        <td colspan="2" class="px-6 py-4 text-right text-sm font-bold text-gray-700">Total</td>
                        <td class="px-6 py-4 text-sm font-bold text-pink-700">
                            Rp {{ number_format($cartItems->sum(fn($order) => $order->game->price), 0, ',', '.') }}
                        </td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>

        {{-- Tombol Checkout --}}
        <div class="mt-10 flex justify-end" data-aos="zoom-in">
            <a href="{{ route('cart.checkout.form') }}"
               class="inline-flex items-center bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg shadow hover:bg-yellow-300 transition duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 4m12-4l2 4m-6-4V7m0 10v4" />
                </svg>
                Lanjut ke Checkout
            </a>
        </div>
    @endif
</div>
@endsection
