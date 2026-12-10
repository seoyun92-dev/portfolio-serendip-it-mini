import { createEl } from "../dom.js";

export const renderPostForm = () => {
  const $app = document.getElementById("app");
  // 뒤로가기 버튼
  const $back = createEl("button", "post-detail-back", "← 목록");
  $back.addEventListener("click", () => {
    location.hash = "#/";
  });
  $app.appendChild($back);
  const $postForm = createEl("div", "post-form");
  const $formTitle = createEl("h2", "form-title", "새 글");
  // 포스트 이미지 영역
  const $postFormImages = createEl("div", "post-form-images", "이미지");
  // 포스트 카테고리 영역
  const $postFormCategories = createEl(
    "div",
    "post-form-categories",
    "카테고리",
  );
  // 포스트 제목 영역
  const $postFormTitleArea = createEl("div", "post-form-title-area");
  const $postFormTitleLabel = createEl(
    "label",
    "post-form-title-label",
    "제목",
  );
  $postFormTitleLabel.htmlFor = "post-form-title";
  const $postFormTitle = createEl("input", "post-form-title");
  $postFormTitle.id = "post-form-title";
  $postFormTitle.placeholder = "제목을 입력하세요.";
  $postFormTitleArea.append($postFormTitleLabel, $postFormTitle);
  // 포스트 본문 영역
  const $postFormContentArea = createEl("div", "post-form-content-area");
  const $postFormContentLabel = createEl(
    "label",
    "post-form-content-label",
    "본문",
  );
  $postFormContentLabel.htmlFor = "post-form-content";
  const $postFormContent = createEl("textarea", "post-form-content");
  $postFormContent.id = "post-form-content";
  $postFormContent.placeholder = "내용을 입력하세요.";
  $postFormContentArea.append($postFormContentLabel, $postFormContent);
  // 포스트 저장 버튼 영역
  const $postFormSave = createEl("button", "post-form-save", "저장");
  $postForm.append(
    $formTitle,
    $postFormImages,
    $postFormCategories,
    $postFormTitleArea,
    $postFormContentArea,
    $postFormSave,
  );
  $app.append($postForm);
};
