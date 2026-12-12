import { useContext, useState } from "react";
import styles from "./NewsList.module.css";
import { NewsContext } from "../../context/NewsContext";
import NewsStory from "../NewsStory/NewsStory";

export default function NewsList({ onSelectStory }) {
  const { stories, loading } = useContext(NewsContext);

  if (loading)
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading latest stories...</p>
      </div>
    );
  else
    return (
      <div className={styles.newsList}>
        {stories.map((oneStory) => {
          return (
            <NewsStory
              key={oneStory.url || oneStory.id}
              author={oneStory.author}
              title={oneStory.title}
              urlToImage={oneStory.urlToImage}
              onClick={() => onSelectStory(oneStory)}
            />
          );
        })}
      </div>
    );
}
