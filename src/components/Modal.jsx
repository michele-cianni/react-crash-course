import { useNavigate } from "react-router-dom";

import styles from "./Modal.module.css";

function Modal({ children }) {
  const navigate = useNavigate();

  const closeModalHandler = () => {
    navigate("..");
  };

  return (
    <>
      <div className={styles.backdrop} onClick={closeModalHandler} />
      <dialog open className={styles.modal}>
        {children}
      </dialog>
    </>
  );
}

export default Modal;
