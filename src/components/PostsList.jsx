import Post from "./Post";
import NewPost from "./NewPost";

import styles from "./PostsList.module.css";

function PostsList() {
  return (
    <>
      <NewPost />
      <ul className={styles.posts}>
        <Post author="Michele" body="React.js is awesome!" />
        <Post author="Sara" body="I love React.js too!" />
      </ul>
    </>
  );
}

export default PostsList;
