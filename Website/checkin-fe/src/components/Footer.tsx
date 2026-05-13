import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#032d29] text-white">
      <div className="container-custom py-16">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold">
              Checkin Cần Thơ
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/70">
              Website khám phá du lịch miền Tây hiện đại,
              chia sẻ địa điểm check-in đẹp và kinh nghiệm du lịch Cần Thơ.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-heading text-lg font-bold">
              Khám phá
            </h4>

            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link href="#">Chợ nổi Cái Răng</Link>
              </li>

              <li>
                <Link href="#">Cồn Sơn</Link>
              </li>

              <li>
                <Link href="#">Cù Lao Mây</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading text-lg font-bold">
              Hỗ trợ
            </h4>

            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link href="#">Liên hệ</Link>
              </li>

              <li>
                <Link href="#">Kinh nghiệm</Link>
              </li>

              <li>
                <Link href="#">Chính sách</Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-lg font-bold">
              Theo dõi
            </h4>

            <div className="mt-5 flex gap-3">
              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition hover:bg-primary"
              >
                📘
              </Link>

              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition hover:bg-primary"
              >
                📸
              </Link>

              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition hover:bg-primary"
              >
                ▶️
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
          © 2025 Checkin Cần Thơ. All rights reserved.
        </div>
      </div>
    </footer>
  );
}