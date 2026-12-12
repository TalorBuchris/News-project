import styles from "./NewsStory.module.css";
import img from "../../assets/default-news.svg";

export default function NewsStory({ author, title, urlToImage, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <img src={urlToImage || img} alt="" />
      <div className={styles.text}>
        <h3>{title}</h3>
        <span>{author}</span>
      </div>
    </div>
  );
}
