import { NEWS_URL } from "../config";
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { NewsContext } from "./NewsContext";

export default function NewsProvider({ children }) {
  const { data, loading } = useFetch(NEWS_URL);
  const [customStories, setCustomStories] = useState([]);
  const stories = [...customStories, ...(data?.articles ?? [])];

  function addStory(story) {
    setCustomStories((prevStories) => [story, ...prevStories]);
  }
  return (
    <NewsContext.Provider value={{ stories, loading, addStory }}>
      {children}
    </NewsContext.Provider>
  );
}
