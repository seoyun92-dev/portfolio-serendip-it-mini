import { createEl } from "../dom.js";

export const renderPostDetail = (data, id) => {
  const posts = data.posts;
  const categories = data.categories;
  const paramId = Number(id);
  const $app = document.getElementById("app");
  // data.posts에서 id가 같은 글 찾기 (id는 문자열!)
  const post = posts.find((post) => post.id === paramId);
  // 못 찾았으면 존재하지 않는 글임을 알림으로 보여주고 목록으로 돌아가게 하기
  if (!post) {
    alert(`${paramId}번 글이 존재하지 않아 목록으로 돌아갑니다.`);
    location.replace("#/");
    return;
  }
  // 포스트 데이터를 요소로 만들어 $app에 붙이기
  // 뒤로가기 버튼
  const $back = createEl("button", "post-detail-back", "← 목록");
  $back.addEventListener("click", () => {
    location.hash = "#/";
  });
  $app.appendChild($back);

  // 헤더 => category, title, createdAt
  const $postDetailHeader = createEl("div", "post-detail-header");
  $app.appendChild($postDetailHeader);
  // category
  const findCategory = categories.find(
    (category) => category.id === post.categoryId,
  );
  const $postDetailCategory = createEl(
    "div",
    "post-detail-category",
    `#${findCategory.name}`,
  );
  $postDetailHeader.appendChild($postDetailCategory);
  // title
  const $postDetailTitle = createEl("h2", "post-detail-title", post.title);
  $postDetailHeader.appendChild($postDetailTitle);
  // createdAt
  const $postDetailCreatedAt = createEl(
    "div",
    "post-detail-createdAt",
    post.createdAt.replaceAll("-", "."),
  );
  $postDetailHeader.appendChild($postDetailCreatedAt);
  // 본문 => images, content
  const $postDetailBody = createEl("div", "post-detail-body");
  $app.appendChild($postDetailBody);
  // images
  const $postDetailImages = createEl("div", "post-detail-images");
  $postDetailBody.appendChild($postDetailImages);
  // image
  post.images.forEach((imageUrl) => {
    const $postDetailImage = createEl("img", "post-detail-image");
    $postDetailImage.src = imageUrl;
    $postDetailImage.alt = post.title;
    $postDetailImages.appendChild($postDetailImage);
  });
  // content
  const $postDetailContent = createEl(
    "div",
    "post-detail-content",
    post.content,
  );
  $postDetailBody.appendChild($postDetailContent);
};
