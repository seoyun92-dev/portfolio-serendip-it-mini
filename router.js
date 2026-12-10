import { renderPosts } from "./components/PostList.js";
import { renderPostDetail } from "./components/PostDetail.js";
import { renderCategoryFilter } from "./components/CategoryFilter.js";
import { createEl } from "./dom.js";
import { renderPostForm } from "./components/PostForm.js";

export const router = (data) => {
  const POST_PREFIX = "#/posts/";
  const hash = location.hash;
  const $app = document.getElementById("app");
  // $app 비우기
  $app.replaceChildren();
  // hash가 "#/posts/"로 시작하면 id 꺼내기
  if (hash.startsWith(POST_PREFIX)) {
    const id = hash.slice(POST_PREFIX.length); // "#/posts/" 뒤가 전부 id
    renderPostDetail(data, id);
    return;
  }
  if (hash === "#/write") {
    renderPostForm();
    return;
  }
  // 아니면 포스트 목록 가져오기
  const $filterArea = createEl("div", "filter-area");
  const $listArea = createEl("div", "list-area");
  const $addPost = createEl("button", "add-post");
  $addPost.setAttribute("aria-label", "글 작성");
  $addPost.addEventListener("click", () => {
    location.hash = "#/write";
  });
  $app.append($filterArea, $listArea, $addPost);
  renderCategoryFilter();
  renderPosts();
};
