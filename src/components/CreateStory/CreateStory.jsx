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
        <input
          ref={imageRef}
          type="file"
          id="image"
          accept="image/*"
        />

        <button type="submit">PUBLISH</button>

        {success && (
          <p className={styles.success}>
            Story created successfully!
          </p>
        )}
      </form>
    </div>
  );
}


















/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// // Step 7: CreateStory - a form to add a story by hand.
// import { useState } from "react";
// import styles from "./CreateStory.module.css";

// export default function CreateStory() {
//   // TODO: const { addStory } = useContext(NewsContext)
//   // TODO: a ref for every field: title, author, description, content, image (a file input)
//   // TODO: a <form> with a <label> for every field (Title, Author, Description, Content, Image)
//   //       and a submit button
//   // TODO: on submit:
//   //   - event.preventDefault()
//   //   - read the values from ref.current.value, and the file from ref.current.files[0]
//   //   - build a story object with the same fields as the API:
//   //       { author, title, description, content, urlToImage }   (no file -> urlToImage: null)
//   //   - addStory(story)
//   //   - show the success message: "Story created successfully!"
//   //   - clear the fields and put the cursor in the title field: titleRef.current.focus()

//   return (
//     <div className={styles.create}>
//       <h2>CREATE A STORY</h2>
//       <label htmlFor="title">
//         <input type="text" id="title" placeholder="A strong headline" />
//         TITLE
//       </label>
//       <label htmlFor="author">
//         <input type="text" id="author" placeholder="Who wrote it" />
//         AUTHOR
//       </label>
//       <label htmlFor="desc">
//         <input type="text" id="desc" placeholder="One or two sentences" />
//         DESCRIPTION
//       </label>
//       <label htmlFor="content">
//         <input type="text" id="content" placeholder="The full story" />
//         CONTENT
//       </label>
//       <label htmlFor="file">
//         <input type="file" id="file" placeholder="Choose File" />
//         IMAGE
//       </label>
//       <label htmlFor="submit">
//         <input type="submit" id="submit" value={"PUBLISH"} />
//       </label>
//     </div>
//   );
// }
