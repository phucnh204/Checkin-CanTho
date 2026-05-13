import FadeIn from "@/src/components/animations/FadeIn";
import Breadcrumb from "@/src/components/Breadcrumb";
import DestinationCard from "@/src/components/DestinationCard";
import Footer from "@/src/components/Footer";

import GalleryMasonry from "@/src/components/GalleryMasonry";
import HeroSlider from "@/src/components/HeroSlider";
import Navbar from "@/src/components/Navbar";
import Link from "next/link";

const destinations = [
  {
    title: "Chợ nổi Cái Răng",
    desc:
      "Trải nghiệm văn hóa sông nước đặc trưng miền Tây, ăn sáng trên ghe và khám phá cuộc sống thương hồ.",
    image: "/cho-noi-cai-rang.jpg",
    tag: "Văn hóa",
    location: "Cần Thơ",
    time: "05:00 - 09:00",
    href: "/cho-noi-cai-rang",
  },
  {
    title: "Cồn Sơn",
    desc:
      "Địa điểm du lịch sinh thái nổi tiếng với vườn trái cây, cá lóc bay và trải nghiệm làm bánh dân gian.",
    image: "/con-son.jpg",
    tag: "Sinh thái",
    location: "Bình Thủy",
    time: "08:00 - 17:00",
    href: "/con-son",
  },
  {
    title: "Cù Lao Mây",
    desc:
      "Không gian yên bình giữa sông Hậu với thiên nhiên xanh mát và trải nghiệm nghỉ dưỡng miền quê.",
    image: "/cu-lao-may.jpg",
    tag: "Nghỉ dưỡng",
    location: "Sông Hậu",
    time: "Cả ngày",
    href: "/cu-lao-may",
  },
];

const experiences = [
  "Đi thuyền ngắm bình minh trên sông",
  "Thưởng thức đặc sản miền Tây",
  "Check-in vườn trái cây",
  "Tìm hiểu văn hóa sông nước",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-text">
      <Navbar />

      {/* Hero */}
      <HeroSlider />

      <Breadcrumb
        items={[
          {
            label: "Du lịch Cần Thơ",
          },
        ]}
      />
      {/* Intro */}
      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Du lịch Cần Thơ
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Điểm đến lý tưởng cho người yêu thiên nhiên, văn hóa và ẩm thực
              miền Tây
            </h2>

            <p className="mt-6 text-lg leading-8 text-text-light">
              Cần Thơ nổi tiếng với kênh rạch, chợ nổi, vườn trái cây và nếp
              sống hiền hòa. Đây là lựa chọn phù hợp cho chuyến đi cuối tuần,
              du lịch gia đình hoặc trải nghiệm văn hóa Nam Bộ.
            </p>
          </div>

          <div className="rounded-[2rem] border border-primary/10 bg-white p-8 shadow-soft">
            <h3 className="font-heading text-2xl font-bold text-primary-dark">
              Vì sao nên chọn Cần Thơ?
            </h3>

            <ul className="mt-7 space-y-5">
              {experiences.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    ✓
                  </span>
                  <span className="text-text-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="diem-den" className="section-padding bg-background-soft">
        <div className="container-custom">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Điểm đến nổi bật
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
              Những nơi không nên bỏ lỡ khi đến Cần Thơ
            </h2>

            <p className="mt-5 text-lg text-text-light">
              Khám phá văn hóa miền Tây, check-in cảnh đẹp và trải nghiệm
              du lịch sinh thái độc đáo.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {destinations.map((item) => (
              <FadeIn key={item.title} delay={1 * 0.12}>
                <DestinationCard
                  key={item.title}
                  title={item.title}
                  desc={item.desc}
                  image={item.image}
                  tag={item.tag}
                  location={item.location}
                  time={item.time}
                  href={item.href}
                />
              </FadeIn>
            ))}

          </div>
        </div>
      </section>

      <GalleryMasonry />

      {/* CTA */}
      <section id="kinh-nghiem" className="section-padding">
        <div className="container-custom">
          <div className="rounded-[2rem] bg-primary-dark px-6 py-14 text-center text-white shadow-card sm:px-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary-light">
              Lên lịch trình ngay
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
              Sẵn sàng cho chuyến đi Cần Thơ đáng nhớ?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
              Khám phá địa điểm đẹp, trải nghiệm đặc sản, lưu lại khoảnh khắc
              miền Tây và xây dựng hành trình phù hợp với bạn.
            </p>

            <Link
              href="#diem-den"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-3 font-bold text-primary-dark transition hover:bg-background-soft focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Bắt đầu khám phá
            </Link>
          </div>
        </div>

        

      </section>
      <Footer />
    </main>
  );
}