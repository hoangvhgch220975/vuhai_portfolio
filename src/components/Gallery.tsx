import { useEffect, useRef } from "react";

const photos = [
  "Biển tên Trường Đại học Luật",
  "Thầy cô và sinh viên Trường Đại học Luật",
  "Lễ trao bằng tốt nghiệp",
  "Không gian trưng bày của ĐHQGHN",
  "Lễ trao bằng tiến sĩ, thạc sĩ",
  "Sân khấu sự kiện ĐHQGHN",
  "Lễ đón nhận huân chương của ĐHQGHN",
];

export function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (
        reduced.matches ||
        document.hidden ||
        el.matches(":hover, :focus-within, :active")
      )
        return;
      const step =
        el.children[1].getBoundingClientRect().left -
        el.children[0].getBoundingClientRect().left;
      el.scrollTo({
        left: (Math.round(el.scrollLeft / step) + 1) * step,
        behavior: "smooth",
      });
    }, 4200);
    return () => clearInterval(timer);
  }, []);
  return (
    <section className="gallery" aria-label="Ảnh hoạt động của trường">
      <div className="caption">
        <h2>Khoảnh khắc tại trường</h2>
        <div>
          <a href="https://law.vnu.edu.vn/">VNU-UL ↗</a> ·{" "}
          <a href="https://vnu.edu.vn/">ĐHQGHN ↗</a>
        </div>
      </div>
      <div
        className="film"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Ảnh trường, dùng phím trái và phải để xem"
        onScroll={(e) => {
          const el = e.currentTarget;
          const length =
            el.children[photos.length].getBoundingClientRect().left -
            el.children[0].getBoundingClientRect().left;
          if (el.scrollLeft >= length - 0.5)
            el.scrollLeft = Math.max(0, el.scrollLeft - length);
        }}
      >
        {[...photos, ...photos].map((alt, i) => (
          <img
            key={i}
            src={"/law-" + (i % photos.length) + ".webp"}
            alt={i < photos.length ? alt : ""}
            draggable={false}
          />
        ))}
      </div>
    </section>
  );
}
