import { createEl } from "../dom.js";

export const renderPostForm = () => {
  const $app = document.getElementById("app");
  const $postForm = createEl("div", "post-form", "postForm");
  $app.append($postForm);
};
