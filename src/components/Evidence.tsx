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
        <img src={"/assignments/" + file} alt={label} />
      </button>

      <dialog
        ref={modal}
        aria-label={label}
        onClick={() => modal.current?.close()}
      >
        <button>Đóng ×</button>
        <img alt={label} src={"/assignments/" + file} />
      </dialog>
    </figure>
  );
}
