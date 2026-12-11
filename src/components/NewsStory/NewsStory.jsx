/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 4: NewsStory - the card of one story.
import styles from "./NewsStory.module.css";
import img from "../../assets/default-news.svg";
/**
 * @param {object} props
 * @param {string} props.author     - the writer or the source of the story
 * @param {string} props.title      - the title
 * @param {string|null} props.urlToImage - the image (null -> show the default image src/assets/default-news.svg)
 * @param {() => void} props.onClick - call it when the card is clicked
 */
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
