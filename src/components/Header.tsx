import { NavLink, Link } from "react-router-dom";
export function Header() {
  return (
    <header>
      <Link className="logo" to="/">
        <img
          src="/vnu-ul-green.png"
          width="44"
          height="44"
          alt="Trường Đại học Luật, ĐHQGHN"
        />
        Portfolio
      </Link>
      <nav>
        {[
          ["/", "Giới thiệu"],
          ["/du-an", "Bài tập"],
          ["/tong-ket", "Tổng kết"],
        ].map(([url, label]) => (
          <NavLink key={url} to={url}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="btn small" to="/ban-in">
        Bản PDF ↓
      </Link>
    </header>
  );
}
