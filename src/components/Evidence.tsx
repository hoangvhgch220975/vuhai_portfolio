import { useRef } from "react";
export function Evidence({ file, label }: { file: string; label: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button
        className="photo"
        aria-label={"Phóng to " + label}
        onClick={() => modal.current?.showModal()}
      >
        <img src={"/" + file + ".jpg"} alt={label} />
      </button>
      <figcaption>{label}</figcaption>
      <dialog
        ref={modal}
        aria-label={label}
        onClick={() => modal.current?.close()}
      >
        <button>Đóng ×</button>
        <img alt={label} src={"/" + file + ".jpg"} />
      </dialog>
    </figure>
  );
}
