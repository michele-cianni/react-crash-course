import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import Posts from "./routes/Posts.jsx";
import NewPost from "./routes/NewPost.jsx";
import PostDetails from "./routes/PostDetails.jsx";
import RootLayout from "./routes/RootLayout.jsx";
import { getPosts, getPostById, createPost } from "./lib/posts.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Posts />,
        loader: getPosts,
        children: [
          { path: "/new-post", element: <NewPost />, action: createPost },
          { path: "/:id", element: <PostDetails />, loader: getPostById }
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
