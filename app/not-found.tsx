import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F7F2] px-4 text-center">
      <div className="max-w-md rounded-3xl border-2 border-[#171717] bg-[#FFFFFF] p-8 hard-shadow">
        <p className="font-hand text-3xl text-[#171717]">404 / Arsip Tidak Ditemukan</p>
        <h1 className="mt-2 font-display text-4xl text-[#171717]">HALAMAN KOSONG</h1>
        <p className="mt-3 text-sm text-[#171717]/80">
          Folder atau case study yang Anda cari belum tersedia di arsip ini.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-full border-2 border-[#171717] bg-[#25C76A] px-6 py-2.5 text-sm font-semibold text-[#171717]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
