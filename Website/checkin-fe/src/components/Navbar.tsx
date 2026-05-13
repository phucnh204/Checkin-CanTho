"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Điểm đến", href: "#diem-den" },
  { label: "Gallery", href: "#gallery" },
  { label: "Kinh nghiệm", href: "#kinh-nghiem" },
  { label: "Liên hệ", href: "#lien-he" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-background-dark/75 text-white backdrop-blur-2xl">
      <nav className="container-custom flex h-20 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-white/30 transition group-hover:scale-105">
            <Image
              src="/Checkin.png"
              alt="Checkin Cần Thơ"
              fill
              priority
              sizes="48px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-heading text-lg font-extrabold leading-none">
              Checkin Cần Thơ
            </p>
            <p className="mt-1 text-xs font-medium text-white/60">
              Khám phá miền Tây
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-white/72 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#diem-den"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-dark shadow-soft transition hover:-translate-y-0.5 hover:bg-background-soft"
          >
            Khám phá ngay
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-xl text-white backdrop-blur transition hover:bg-white/15 lg:hidden"
          aria-label="Mở menu"
          aria-expanded={open}
        >
          {open ? "×" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-background-dark/95 px-4 pb-5 pt-3 backdrop-blur-2xl lg:hidden">
          <div className="container-custom rounded-[1.5rem] border border-white/10 bg-white/6 p-3 shadow-card">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="#diem-den"
              onClick={() => setOpen(false)}
              className="mt-3 flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-primary-dark transition hover:bg-background-soft"
            >
              Khám phá ngay
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}