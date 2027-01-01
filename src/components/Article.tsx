import { projects } from "../content/projects";
import { Evidence } from "./Evidence";
export function Article({ p }: { p: (typeof projects)[number] }) {
  return (
    <article>
      <small>Bài tập {p.number}</small>
      <div className="jump">
        <a
          className="btn"
          href={"/bai-" + p.id + ".pdf"}
          target="_blank"
          rel="noreferrer"
        >
          Xem PDF ↗
        </a>
      </div>
      <div className="original">
        {p.blocks.map((block, i) => {
          if (block.rows)
            return (
              <div className="table" key={i}>
                <table>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          r === 0 ? (
                            <th key={c}>{cell}</th>
                          ) : (
                            <td key={c}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          if (block.file)
            return <Evidence key={i} file={block.file} label={block.label} />;
          const Tag = i === 0 ? "h1" : block.heading ? "h2" : "p";
          return (
            <Tag key={i} data-marker={block.marker || undefined}>
              {block.text}
            </Tag>
          );
        })}
      </div>
    </article>
  );
}
