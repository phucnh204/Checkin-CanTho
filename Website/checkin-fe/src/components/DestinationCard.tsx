import Link from "next/link";

type DestinationCardProps = {
  title: string;
  desc: string;
  image: string;
  tag: string;
  location: string;
  time: string;
  href: string;
};

export default function DestinationCard({
  title,
  desc,
  image,
  tag,
  location,
  time,
  href,
}: DestinationCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-card">
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        {/* Tag */}
        <div className="absolute left-5 top-5">
          <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary-dark backdrop-blur">
            {tag}
          </span>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-5 left-5 right-5">
          <div className="flex items-center gap-3 text-sm text-white/80">
            <span>📍 {location}</span>
            <span>•</span>
            <span>🕒 {time}</span>
          </div>

          <h3 className="mt-3 font-heading text-3xl font-bold text-white">
            {title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <p className="line-clamp-3 leading-7 text-text-light">
          {desc}
        </p>

        {/* Features */}
        <div className="mt-6 flex flex-wrap gap-2">
          {["Check-in", "Ẩm thực", "Miền Tây"].map((item) => (
            <span
              key={item}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-7 flex items-center justify-between">
          <Link
            href={href}
            className="inline-flex items-center gap-2 font-bold text-primary transition group-hover:translate-x-1 group-hover:text-primary-dark"
          >
            Khám phá ngay
            <span className="transition group-hover:translate-x-1">
              →
            </span>
          </Link>

          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary hover:text-white">
            ♥
          </button>
        </div>
      </div>

      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-black/5" />
    </article>
  );
}