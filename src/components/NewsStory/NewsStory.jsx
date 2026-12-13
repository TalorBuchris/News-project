import styles from "./NewsStory.module.css";
import img from "../../assets/default-news.svg";

export default function NewsStory({ author, title, urlToImage, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      {/* ...הזה אצלי במחשב API שורה 8 אמורה להיות במקום שורה 9 אבל העדפתי שלא יהיו לי תמונות מה */}
      {/* <img src={urlToImage || img} /> */}
      <img src={img} />
      <div className={styles.text}>
        <h3>{title}</h3>
        <span>{author}</span>
      </div>
    </div>
  );
}
