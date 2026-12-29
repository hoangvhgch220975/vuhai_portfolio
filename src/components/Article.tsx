import type { Project } from "../content/projects";
import { rows, content } from "../content/excerpts.json";
import { Evidence } from "./Evidence";
export function Article({ p }: { p: Project }) {
  return (
    <article>
      <small>
        <span>Bài tập {p.number}</span> {p.tool}
      </small>
      <h1>{p.title}</h1>
      <p>{p.goal}</p>
      <div
        className="jump"
        role="navigation"
        aria-label={"Mục lục bài " + p.number}
      >
        <a href={"#method-" + p.id}>Cách thực hiện</a>
        <a href={"#result-" + p.id}>Kết quả</a>
        <a href={"#proof-" + p.id}>
          {p.images.length ? "Minh chứng" : "Bảng đánh giá"}
        </a>
        <a href={"#notes-" + p.id}>Chi tiết</a>
        <a
          className="btn"
          href={"/bai-" + p.id + ".pdf"}
          target="_blank"
          rel="noreferrer"
        >
          Xem PDF bài {p.number} ↗
        </a>
      </div>
      <h2 id={"method-" + p.id}>Cách thực hiện</h2>
      <p>{p.method}</p>
      <h2 id={"result-" + p.id}>Kết quả</h2>
      <p>{p.result}</p>
      <h2 className="proof" id={"proof-" + p.id}>
        {p.images.length ? "Minh chứng" : "Bảng đánh giá"}
      </h2>
      {p.id === 2 && (
        <div className="table">
          <table>
            <thead>
              <tr>
                <th>Nguồn</th>
                <th>Loại</th>
                <th>Đánh giá</th>
                <th>Hạng</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((x) => (
                    <td key={x}>{x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {p.images.map(([file, label]) => (
        <Evidence key={file} file={file} label={label} />
      ))}
      <h2 id={"notes-" + p.id}>{p.heading}</h2>
      {content[p.id - 1].map((x, i) => (
        <div className="excerpt" key={i}>
          {p.id === 1 && (
            <b>
              {
                [
                  "Đổi tên tệp",
                  "Tạo thư mục con",
                  "Sao chép tệp",
                  "Di chuyển tệp",
                ][i]
              }
            </b>
          )}
          {p.id === 3 && i < 5 && (
            <b>
              {
                [
                  "Tóm tắt · Ban đầu",
                  "Tóm tắt · Cải tiến",
                  "Tóm tắt · Nâng cao",
                  "Giải thích · Ban đầu",
                  "Giải thích · Cải tiến",
                ][i]
              }
            </b>
          )}
          {x}
        </div>
      ))}
    </article>
  );
}
