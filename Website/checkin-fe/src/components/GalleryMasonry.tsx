const galleryImages = [
  {
    src: "/gallery-cho-noi-1.jpg",
    title: "Bình minh Chợ nổi",
    height: "h-80",
  },
  {
    src: "/gallery-con-son-1.jpg",
    title: "Cồn Sơn xanh mát",
    height: "h-96",
  },
  {
    src: "/gallery-cu-lao-may-1.jpg",
    title: "Cù Lao Mây yên bình",
    height: "h-72",
  },
  {
    src: "/gallery-am-thuc-1.jpg",
    title: "Ẩm thực miền Tây",
    height: "h-96",
  },
  {
    src: "/gallery-vuon-trai-cay-1.jpg",
    title: "Vườn trái cây",
    height: "h-80",
  },
  {
    src: "/gallery-song-hau-1.jpg",
    title: "Sông Hậu chiều tà",
    height: "h-72",
  },
];

export default function GalleryMasonry() {
  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Gallery Check-in
          </p>

          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            Khoảnh khắc đẹp tại Cần Thơ
          </h2>

          <p className="mt-5 text-lg text-text-light">
            Những góc ảnh nổi bật từ Chợ nổi Cái Răng, Cồn Sơn, Cù Lao Mây và
            nhịp sống miền Tây sông nước.
          </p>
        </div>

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {galleryImages.map((item) => (
            <figure
              key={item.src}
              className="group relative mb-6 break-inside-avoid overflow-hidden rounded-[2rem] bg-background-soft shadow-soft"
            >
              <div className={`${item.height} relative overflow-hidden`}>
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.src})` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />

                <figcaption className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-heading text-xl font-bold text-white">
                    {item.title}
                  </p>

                  <p className="mt-2 translate-y-3 text-sm text-white/75 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Khám phá vẻ đẹp miền Tây qua từng khung hình.
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}