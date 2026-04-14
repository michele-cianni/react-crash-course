import Post from "./Post";

import styles from "./PostsList.module.css";

function PostsList() {
  return (
    <ul className={styles.posts}>
      <Post author="Michele" body="React.js is awesome!" />
      <Post author="Sara" body="I love React.js too!" />
    </ul>
  );
}

export default PostsList;
