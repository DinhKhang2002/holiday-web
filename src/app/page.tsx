import CardForm from '@/components/CardForm';

export default function CreateCardPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffe4e6,_transparent_60%),_radial-gradient(circle_at_bottom,_#22d3ee,_transparent_55%)]">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-4 py-10 md:flex-row md:gap-12">
        {/* Hero / giới thiệu */}
        <section className="flex w-full flex-1 flex-col items-center md:items-start text-center md:text-left space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1 text-xs font-semibold text-sky-600 shadow-sm backdrop-blur">
            Thiệp online cho mọi dịp lễ lớn
          </span>
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-slate-900 drop-shadow-sm md:text-5xl">
            Gửi trọn{" "}
            <span className="bg-linear-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
              lời chúc
            </span>{" "}
            qua những{" "}
            <span className="bg-linear-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
              thiệp web sống động
            </span>
          </h1>
          <p className="max-w-xl text-sm text-slate-600 md:text-base">
            Chọn chủ đề Giáng sinh, Năm mới, Lễ tình nhân hay Tết Nguyên Đán, thêm lời chúc
            và hình kỷ niệm. Thiệp sẽ hiển thị dưới dạng slide tương tác và có thể chia sẻ qua QR.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start text-xs md:text-sm">
            <span className="rounded-full bg-white/70 px-3 py-1 text-slate-600 shadow">🎄 Giáng sinh</span>
            <span className="rounded-full bg-white/70 px-3 py-1 text-slate-600 shadow">🎆 Năm mới</span>
            <span className="rounded-full bg-white/70 px-3 py-1 text-slate-600 shadow">💖 Lễ tình nhân</span>
            <span className="rounded-full bg-white/70 px-3 py-1 text-slate-600 shadow">🧧 Tết Nguyên Đán</span>
          </div>
        </section>

        {/* Form tạo thiệp */}
        <section className="flex w-full flex-1 items-center justify-center">
          <CardForm />
        </section>
      </div>
    </main>
  );
}