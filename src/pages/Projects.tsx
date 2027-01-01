import { Link } from "react-router-dom";
import { projects } from "../content/projects";
const titles = [
  "Thao tác cơ bản với tệp tin và thư mục",
  "Pháp luật về bảo vệ dữ liệu cá nhân trong hoạt động thương mại điện tử tại Việt Nam",
  "Chọn 3 tác vụ học tập phổ biến và viết với 3 dạng prompt khác nhau",
  "Ứng dụng công cụ hợp tác trực tuyến trong quá trình thực hiện dự án nhóm",
  "Tổng quan dự án và quy trình thực hiện",
  "Nghiên cứu chính sách sử dụng AI tại trường đại học",
];

export function Projects() {
  return (
    <section className="projects">
      <small>Hồ sơ học tập / 06 bài</small>
      <h1>
        Bài tập <em>thực hành</em>
      </h1>
      {projects.map((p) => (
        <Link key={p.slug} className="row" to={"/du-an/" + p.slug}>
          <h2>
            <b>Bài {p.id}:</b> {titles[p.id - 1]}
          </h2>
          <i aria-hidden="true">↗</i>
        </Link>
      ))}
    </section>
  );
}
