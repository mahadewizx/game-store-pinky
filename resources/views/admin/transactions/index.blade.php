@extends('layouts.admin')

@section('title', '💸 Transaksi Menunggu Konfirmasi')
@section('header', '🎀 Konfirmasi Transaksi')

@section('content')
<div class="container mx-auto py-8 px-4 text-pink-900">
    {{-- Judul Halaman --}}
    <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-pink-600">📥 Daftar Transaksi Menunggu Konfirmasi</h2>
    </div>

    {{-- Alert Sukses & Error --}}
    @if(session('success'))
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-4">
            ✅ {{ session('success') }}
        </div>
    @endif

    @if(session('error'))
        <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-4">
            ❌ {{ session('error') }}
        </div>
    @endif

    {{-- Tabel Transaksi --}}
    @if($orders->isEmpty())
        <p class="text-center text-gray-500 italic">Belum ada transaksi yang menunggu konfirmasi~ 🌙</p>
    @else
        <div class="overflow-x-auto">
            <table class="min-w-full bg-white rounded-2xl overflow-hidden shadow-md">
                <thead class="bg-pink-200 text-pink-900 text-left text-sm uppercase tracking-wider">
                    <tr>
                        <th class="py-4 px-6">#</th>
                        <th class="py-4 px-6">User</th>
                        <th class="py-4 px-6">Game 🎮</th>
                        <th class="py-4 px-6">Metode 💳</th>
                        <th class="py-4 px-6">No. Pembayaran</th>
                        <th class="py-4 px-6">Tanggal 🕒</th>
                        <th class="py-4 px-6">Aksi 🎯</th>
                    </tr>
                </thead>
                <tbody class="text-gray-700">
                    @foreach($orders as $idx => $order)
                        <tr class="border-b hover:bg-pink-50 transition">
                            <td class="py-4 px-6">{{ $idx + 1 }}</td>
                            <td class="py-4 px-6 font-medium text-pink-700">{{ $order->user->name }}</td>
                            <td class="py-4 px-6">{{ $order->game->title }}</td>
                            <td class="py-4 px-6 capitalize">{{ $order->payment_method }}</td>
                            <td class="py-4 px-6 font-mono">{{ $order->payment_number }}</td>
                            <td class="py-4 px-6">{{ $order->created_at->format('d-m-Y H:i') }}</td>
                            <td class="py-4 px-6">
                                <form action="{{ route('admin.transactions.confirm', $order->id) }}" method="POST" onsubmit="return confirm('Yakin konfirmasi transaksi ini? 😇');" class="inline">
                                    @csrf
                                    <button class="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full shadow transition duration-200">
                                        Konfirmasi 💖
                                    </button>
                                </form>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif
</div>
@endsection
