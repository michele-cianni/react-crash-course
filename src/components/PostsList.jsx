import { useState } from "react";
import Post from "./Post";
import NewPost from "./NewPost";
import Modal from "./Modal";

import styles from "./PostsList.module.css";

function PostsList() {
  const [enteredBody, setEnteredBody] = useState("");
  const bodyChangeHandler = (event) => setEnteredBody(event.target.value);

  const [enteredAuthor, setEnteredAuthor] = useState("");
  const authorChangeHandler = (event) => setEnteredAuthor(event.target.value);

  return (
    <>
      <Modal>
        <NewPost
          onBodyChange={bodyChangeHandler}
          onAuthorChange={authorChangeHandler}
        />
      </Modal>

      <ul className={styles.posts}>
        <Post author={enteredAuthor} body={enteredBody} />
        <Post author="Sara" body="I love React.js too!" />
      </ul>
    </>
  );
}

export default PostsList;
