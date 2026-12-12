/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 5: NewsList - the list of all the stories (the home screen).
import { useContext, useState } from "react";
import styles from "./NewsList.module.css";
import { NewsContext } from "../../context/NewsContext";
import NewsStory from "../NewsStory/NewsStory";

/**
 * Reads { stories, loading } with useContext(NewsContext).
 * @param {object} props
 * @param {(story: object) => void} props.onSelectStory - call it with the story whose card was clicked
 */
export default function NewsList({ onSelectStory }) {
  // TODO: const { stories, loading } = useContext(NewsContext)
  // TODO: while loading -> show "Loading..."
  // TODO: otherwise map over stories -> <NewsStory key={...} ... onClick={() => onSelectStory(story)} />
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
