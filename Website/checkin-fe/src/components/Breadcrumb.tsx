import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-black/5 bg-white">
      <div className="container-custom py-4">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          <li>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-text-light transition hover:text-primary"
            >
             
              Trang chủ
            </Link>
          </li>

          {items.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span className="text-text-light/40">›</span>

              {item.href ? (
                <Link
                  href={item.href}
                  className="font-semibold text-text-light transition hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className="font-bold text-primary-dark"
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}