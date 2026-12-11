/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 8: Navbar - shown on every screen.
import styles from "./Navbar.module.css";

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
  // TODO: a <nav> with the site name and two buttons: "Home" and "Create Story"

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
      {/* <p>{new Date()}</p> */}
      <p>Tuasday, October, 31</p>
    </section>
    </>
  );
}
