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
  const { stories, loading, addStory } = useContext(NewsContext);

  // function click1() {}

  if (loading)
    return (
      <>
        <p>Loading...</p>
      </>
    );
  else
    return (
      <div className={styles.newsList}>
        {stories.map((oneStory) => {
          console.log("story ");
          console.log(oneStory);

          return (
            <NewsStory
              key={oneStory.url}
              author={oneStory.author}
              title={oneStory.title}
              urlToImage={oneStory.urlToImage}
              onClick={() => onNavigate("details")}
            />
          );
        })}
      </div>
    );
}
