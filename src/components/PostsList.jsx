import Post from "./Post";
import NewPost from "./NewPost";
import Modal from "./Modal";

import styles from "./PostsList.module.css";

function PostsList({ isPosting, onStopPosting }) {
  return (
    <>
      {isPosting && (
        <Modal onClose={onStopPosting}>
          <NewPost onCancel={onStopPosting} />
        </Modal>
      )}
      <ul className={styles.posts}>
        <Post author="Sara" body="I love React.js too!" />
      </ul>
    </>
  );
}

export default PostsList;
