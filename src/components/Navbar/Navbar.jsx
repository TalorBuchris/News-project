import styles from "./Navbar.module.css";

export default function Navbar({ onNavigate }) {
  const today = new Date();

  const day = today.toLocaleDateString("en-US", { weekday: "long" });
  const month = today.toLocaleDateString("en-US", { month: "long" });
  const date = today.getDate();
  const year = today.getFullYear();

  const formattedDate = `${day} • ${date} ${month} • ${year}`;

  return (
    <>
      <nav className={styles.navbar}>
        <div>
          <img src="/public/favicon.svg" alt="" />
          <h2>NEWS</h2>
        </div>
        <div>
          <button onClick={() => onNavigate("home")}>HOME</button>
          <button onClick={() => onNavigate("create")}>CREATE STORY</button>
        </div>
      </nav>
      <section className={styles.date}>
        <p>{formattedDate}</p>
      </section>
    </>
  );
}
