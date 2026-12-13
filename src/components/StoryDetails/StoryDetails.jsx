import styles from "./StoryDetails.module.css";
import img from "../../assets/default-news.svg";

export default function StoryDetails({ story, onNavigate }) {
  const publishedDate = new Date(story.publishedAt).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className={styles.details}>
      <button className={styles.backButton}  onClick={() => onNavigate("home")}>
        ← ALL STORIES
      </button>

      <h1>{story.title}</h1>

      <div className={styles.meta}>
        <span>By {story.author || "Unknown author"}</span>
        <span> · {publishedDate}</span>
      </div>

      <img
        className={styles.image}
        // ...הזה אצלי במחשב API שורה 8 אמורה להיות במקום שורה 9 אבל העדפתי שלא יהיו לי תמונות מה
        // src={story.urlToImage || img}
        src={img}
        alt={story.title}
      />

      <p className={styles.description}>{story.description}</p>

      <p className={styles.content}>{story.content}</p>

      <a
        className={styles.readMore}
        href={story.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        READ FULL STORY →
      </a>
    </div>
  );
}
