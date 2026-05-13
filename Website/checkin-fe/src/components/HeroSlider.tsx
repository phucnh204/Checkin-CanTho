"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
    {
        title: "Khám phá Chợ nổi Cái Răng",
        subtitle:
            "Trải nghiệm văn hóa sông nước, ăn sáng trên ghe và ngắm bình minh trên dòng Cần Thơ.",
        image: "/cho-noi-cai-rang.jpg",
        label: "Văn hóa sông nước",
    },
    {
        title: "Check-in Cồn Sơn xanh mát",
        subtitle:
            "Tham quan vườn trái cây, xem cá lóc bay và cảm nhận nhịp sống bình dị miền Tây.",
        image: "/con-son.jpg",
        label: "Du lịch sinh thái",
    },
    {
        title: "Tận hưởng Cù Lao Mây yên bình",
        subtitle:
            "Không gian nghỉ dưỡng nhẹ nhàng giữa sông Hậu, phù hợp cho gia đình và nhóm bạn.",
        image: "/cu-lao-may.jpg",
        label: "Nghỉ dưỡng xanh",
    },
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    const slide = slides[current];

    return (
        <section className="relative isolate min-h-screen overflow-hidden bg-primary-dark pt-20">
            {slides.map((item, index) => (
                <div
                    key={item.title}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${item.image})` }}
                    />
                </div>
            ))}

            <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary/30" />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

            <div className="container-custom relative flex min-h-[calc(100vh-5rem)] items-center py-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={slide.title}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -18 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-3xl"
                    >
                        <p className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur">
                            {slide.label}
                        </p>

                        <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
                            {slide.title}
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
                            {slide.subtitle}
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <Link
                                href="#diem-den"
                                className="btn-primary bg-white text-primary-dark hover:bg-background-soft"
                            >
                                Khám phá ngay
                            </Link>

                            <Link
                                href="#kinh-nghiem"
                                className="rounded-full border border-white/35 px-7 py-3 text-center font-semibold text-white backdrop-blur transition hover:bg-white/10"
                            >
                                Xem kinh nghiệm
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/25 lg:flex"
                aria-label="Slide trước"
            >
                ‹
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/25 lg:flex"
                aria-label="Slide tiếp theo"
            >
                ›
            </button>

            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
                {slides.map((item, index) => (
                    <button
                        key={item.title}
                        onClick={() => setCurrent(index)}
                        className={`h-2.5 rounded-full transition-all ${index === current
                                ? "w-9 bg-white"
                                : "w-2.5 bg-white/45 hover:bg-white/75"
                            }`}
                        aria-label={`Chuyển đến ${item.title}`}
                    />
                ))}
            </div>
        </section>
    );
}