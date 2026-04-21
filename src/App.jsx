import { useState } from "react";
import MainHeader from "./components/MainHeader";
import PostsList from "./components/PostsList";

function App() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const closeModalHandler = () => setModalIsOpen(false);
  const openModalHandler = () => setModalIsOpen(true);

  return (
    <>
      <MainHeader onCreatePost={openModalHandler} />
      <main>
        <PostsList isPosting={modalIsOpen} onStopPosting={closeModalHandler} />
      </main>
    </>
  );
}

export default App;
