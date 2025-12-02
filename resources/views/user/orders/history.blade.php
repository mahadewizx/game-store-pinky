@extends('layouts.app')

@section('title', 'Riwayat Transaksi')

@section('content')
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        AOS.init({ duration: 700, easing: 'ease-in-out', once: true });
    });
</script>

<div class="container mx-auto px-6 py-12 max-w-5xl text-gray-800" data-aos="fade-up">
    <h2 class="text-4xl font-extrabold mb-8 text-pink-600 text-center">🧾 Riwayat Pembelian Game</h2>

    {{-- Flash Message --}}
    @if(session('success'))
        <div class="bg-green-100 border border-green-300 text-green-800 px-5 py-4 rounded-lg mb-6">
            {{ session('success') }}
        </div>
    @endif
    @if(session('error'))
        <div class="bg-red-100 border border-red-300 text-red-800 px-5 py-4 rounded-lg mb-6">
            {{ session('error') }}
        </div>
    @endif

    @if($orders->isEmpty())
        <p class="text-center text-gray-500 text-lg mt-10">Kamu belum membeli game apapun.</p>
    @else
        <div class="bg-white shadow-xl rounded-2xl overflow-x-auto border border-gray-200">
            <table class="min-w-full text-base text-gray-700">
                <thead class="bg-pink-100 uppercase text-sm font-semibold text-pink-800">
                    <tr>
                        <th class="py-4 px-6 text-left">#</th>
                        <th class="py-4 px-6 text-left">Game</th>
                        <th class="py-4 px-6 text-left">Metode</th>
                        <th class="py-4 px-6 text-left">No. Pembayaran</th>
                        <th class="py-4 px-6 text-left">Status</th>
                        <th class="py-4 px-6 text-left">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($orders as $idx => $order)
                        <tr class="border-t border-gray-200 hover:bg-pink-50 transition">
                            <td class="py-4 px-6">{{ $idx + 1 }}</td>
                            <td class="py-4 px-6 font-medium">{{ $order->game->title }}</td>
                            <td class="py-4 px-6 capitalize">{{ $order->payment_method }}</td>
                            <td class="py-4 px-6">{{ $order->payment_number }}</td>
                            <td class="py-4 px-6">
                                @if($order->status == 'waiting_confirmation')
                                    <span class="text-yellow-600 font-semibold">Menunggu</span>
                                @elseif($order->status == 'completed')
                                    <span class="text-green-600 font-semibold">Selesai</span>
                                @else
                                    <span class="text-gray-500">{{ ucfirst($order->status) }}</span>
                                @endif
                            </td>
                            <td class="py-4 px-6 flex gap-2 items-center">
                                @if($order->status == 'completed')
                                    <a href="{{ route('user.games.play', $order->game->id) }}"
                                       class="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold text-sm px-4 py-2 rounded-lg transition shadow">
                                        ▶️ Mainkan
                                    </a>
                                @else
                                    <span class="text-gray-400">-</span>
                                @endif

                                @if($order->status !== 'pending')
                                    <a href="{{ route('orders.pdf', $order->id) }}" target="_blank"
                                       class="bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm px-4 py-2 rounded-lg shadow transition"
                                       title="Cetak PDF">
                                        📄 PDF
                                    </a>
                                @endif
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif
</div>
@endsection
