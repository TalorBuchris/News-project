import { useState, useContext, useRef } from "react";
import styles from "./CreateStory.module.css";
import { NewsContext } from "../../context/NewsContext";

export default function CreateStory() {
  const { addStory } = useContext(NewsContext);

  const titleRef = useRef(null);
  const authorRef = useRef(null);
  const descriptionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  const [success, setSuccess] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const file = imageRef.current.files[0];

    const story = {
      id: crypto.randomUUID(),
      author: authorRef.current.value,
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      content: contentRef.current.value,
      urlToImage: file ? URL.createObjectURL(file) : null,
    };

    addStory(story);

    setSuccess(true);

    event.target.reset();
    titleRef.current.focus();
  }

  return (
    <div className={styles.create}>
      <h2>CREATE A STORY</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="title">TITLE</label>
        <input
          ref={titleRef}
          type="text"
          id="title"
          placeholder="A strong headline"
          required
        />

        <label htmlFor="author">AUTHOR</label>
        <input
          ref={authorRef}
          type="text"
          id="author"
          placeholder="Who wrote it?"
          required
        />

        <label htmlFor="description">DESCRIPTION</label>
        <textarea
          ref={descriptionRef}
          id="description"
          placeholder="One or two sentences"
          required
        />

        <label htmlFor="content">CONTENT</label>
        <textarea
          ref={contentRef}
          id="content"
          placeholder="The full story"
          required
        />

        <label htmlFor="image">IMAGE</label>
        <input ref={imageRef} type="file" id="image" accept="image/*" />

        <button type="submit">PUBLISH</button>

        {success && (
          <p className={styles.success}>Story created successfully!</p>
        )}
      </form>
    </div>
  );
}