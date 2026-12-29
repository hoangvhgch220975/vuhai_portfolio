import { Link } from "react-router-dom";
import { projects } from "../content/projects";
export function Projects() {
  return (
    <section className="projects">
      <small>Hồ sơ học tập / 06 bài</small>
      <h1>
        Bài tập <em>thực hành</em>
      </h1>
      {projects.map((p) => (
        <Link key={p.slug} className="row" to={"/du-an/" + p.slug}>
          <span>
            Bài {p.number} <i aria-hidden="true">↗</i>
          </span>
          <h2>{p.title}</h2>
          <p>{p.goal}</p>
          <strong>{p.tool}</strong>
        </Link>
      ))}
    </section>
  );
}
