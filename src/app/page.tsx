import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-cyan-500 flex flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl text-red-600 font-bold tracking-tight">
        Catat Uang, Tanpa Ribet
      </h1>
      <p className="max-w-md text-muted-foreground">
        Pencatat pemasukan dan pengeluaran yang cepat dan sederhana.
      </p>
      <div className="flex gap-3">
        <button>
          <Link href="/register">Mulai Gratis</Link>
        </button>
        <button>
          <Link href="/login">Masuk</Link>
       </button>
      </div>
    </main>
  );
}