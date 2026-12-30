import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
  useParams,
} from "react-router-dom";
import { useEffect } from "react";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./style.css";
import { projects } from "./content/projects";
import { Home, About } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { Reflection } from "./pages/Reflection";
import { Header } from "./components/Header";
import { Article } from "./components/Article";
function Missing() {
  return <Link to="/">Không tìm thấy trang. Về trang chủ →</Link>;
}
function Detail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  return p ? (
    <>
      <Link to="/du-an">← Danh sách bài tập</Link>
      <Article p={p} />
      <div className="actions">
        <Link to={"/du-an/" + projects[(p.id + 4) % 6].slug}>← Bài trước</Link>
        <Link to={"/du-an/" + projects[p.id % 6].slug}>Bài tiếp →</Link>
      </div>
    </>
  ) : (
    <Missing />
  );
}
function Print() {
  return (
    <>
      <div className="actions">
        <button className="btn" onClick={() => window.print()}>
          In / Lưu PDF
        </button>
        <a href="/portfolio.pdf" download>
          Tải bản tổng hợp ↓
        </a>
      </div>
      <About />
      {projects.map((p) => (
        <Article key={p.slug} p={p} />
      ))}
      <Reflection />
    </>
  );
}
function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      pathname === "/"
        ? "Vũ Văn Hải | Portfolio"
        : (document.querySelector("h1")?.textContent || "Portfolio") +
          " | Vũ Văn Hải";
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <Header />
      <main key={pathname} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/du-an" element={<Projects />} />
          <Route path="/du-an/:slug" element={<Detail />} />
          <Route path="/tong-ket" element={<Reflection />} />
          <Route path="/ban-in" element={<Print />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer>
        Vũ Văn Hải · K70LKD-B<Link to="/du-an">06 bài tập ↗</Link>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
