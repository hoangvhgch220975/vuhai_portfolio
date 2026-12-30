import styles from "./Badge.module.css";
export function Badge() {
  return (
    <div
      className={styles.stage}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--angle",
          ((e.clientX - r.left) / r.width - 0.5) * 32 + "deg",
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--angle")}
    >
      <div className={styles.card}>
        <div className={styles.top}>
          <i aria-hidden="true" /> <span>VNU − UL</span>
        </div>
        <img src="/avatar.jpg" alt="Chân dung Vũ Văn Hải" />
        <strong>Vũ Văn Hải</strong>
        <div>Luật kinh doanh</div>
        <div className={styles.studentId}>MSSV: 25063098</div>
        <div className={styles.bottom}>
          K70LKD-B <i />
        </div>
      </div>
    </div>
  );
}
