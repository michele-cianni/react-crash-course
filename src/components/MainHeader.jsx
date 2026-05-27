import { Link } from "react-router-dom";
import { MdPostAdd, MdMessage } from "react-icons/md";

import styles from "./MainHeader.module.css";

function MainHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>
        <MdMessage />
        React Poster
      </h1>
      <p>
        {/*Use Link component instead of <a> to prevent full page reload*/}
        <Link to="new-post" className={styles.button}>
          <MdPostAdd size={18} />
          New Post
        </Link>
      </p>
    </header>
  );
}

export default MainHeader;
