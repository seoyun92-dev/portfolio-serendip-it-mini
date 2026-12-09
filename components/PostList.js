import { createEl } from "../dom.js";

export const renderPosts = (data) => {
  const posts = data.posts;
  const categories = data.categories;

  const $app = document.getElementById("app");
  const $postList = createEl("ul", "post-list");
  $app.appendChild($postList);

  posts.forEach((post) => {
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
