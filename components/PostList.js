import { createEl } from "../dom.js";
import { state } from "../state.js";

export const renderPosts = () => {
  const posts = state.data.posts;
  const categories = state.data.categories;
  const { t, id } = state.filter;

  // 필터 조건에 맞는 글만 남김 (true면 남기고 false면 뺌)
  const filteredPosts = posts.filter((post) => {
    if (t === "all") return true; // 전체: 다 보여줌
    if (t === "cat") return post.categoryId === id; // 카테고리: 글의 categoryId가 같은 것만
    // 그룹: 글에는 그룹 id가 없고 categoryId만 있음
    // ① 글의 categoryId로 카테고리를 찾고 ② 그 카테고리의 parentId가 그룹 id와 같은지 비교
    const category = categories.find((c) => c.id === post.categoryId);
    return category.parentId === id;
  });

  const $listArea = document.querySelector(".list-area");
  $listArea.replaceChildren();

  const $postList = createEl("ul", "post-list");
  $listArea.appendChild($postList);

  filteredPosts.forEach((post) => {
    const $post = createEl("li", "post");
    $postList.appendChild($post);

    // 글을 누르면 주소가 #/posts/{id}로 바뀌도록!
    $post.addEventListener("click", () => {
      location.hash = `#/posts/${post.id}`;
    });

    const $postImages = createEl("div", "post-images");
    $post.appendChild($postImages);
    // image
    post.images.forEach((imageUrl) => {
      const $postImage = createEl("img", "post-image");
      $postImage.src = imageUrl;
      $postImage.alt = post.title;
      $postImages.appendChild($postImage);
    });
    // header => category, createdAt
    const $postHeader = createEl("div", "post-header");
    $post.appendChild($postHeader);
    // category
    const findCategory = categories.find(
      (category) => category.id === post.categoryId,
    );
    const $postCategory = createEl(
      "div",
      "post-category",
      `#${findCategory.name}`,
    );
    $postHeader.appendChild($postCategory);
    // createdAt
    const $postCreatedAt = createEl(
      "div",
      "post-createdAt",
      post.createdAt.replaceAll("-", "."),
    );
    $postHeader.appendChild($postCreatedAt);
    // title
    const $postTitle = createEl("h2", "post-title", post.title);
    $post.appendChild($postTitle);
    // content
    const $postContent = createEl("div", "post-content", post.content);
    $post.appendChild($postContent);
  });
};
