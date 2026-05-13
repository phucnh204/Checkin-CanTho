import Link from "next/link";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Điểm đến", href: "#diem-den" },
  { label: "Kinh nghiệm", href: "#kinh-nghiem" },
  { label: "Lịch trình", href: "#lich-trinh" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-primary-dark/80 backdrop-blur-xl">
      <nav className="container-custom flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl font-black text-primary-dark shadow-soft transition group-hover:scale-105">
            <Link href="/Checkin.png">
              <img src="/Checkin.png" alt="Checkin Cần Thơ" className="h-full w-full object-cover" />
            </Link>
          </div>

          <div>
            <p className="font-heading text-lg font-extrabold leading-none text-white">
              Checkin Cần Thơ
            </p>
            <p className="mt-1 text-xs font-medium text-white/65">
              Du lịch miền Tây
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-white/75 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#diem-den"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-dark transition hover:bg-background-soft"
          >
            Khám phá ngay
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white lg:hidden"
          aria-label="Mở menu"
        >
          ☰
        </button>
      </nav>
    </header>
  );
}