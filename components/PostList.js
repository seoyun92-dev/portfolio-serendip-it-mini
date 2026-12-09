import { createEl } from "../dom.js";

export const renderPosts = (posts) => {
  const $app = document.getElementById("app");
  const $postList = createEl("ul", "post-list");
  posts.forEach((post) => {
    const $postTitle = createEl("li", "post-title", post.title);
    $postList.appendChild($postTitle);
  });
  $app.appendChild($postList);
};
