import { createEl } from "../dom.js";
import { createCategoryField } from "./postForm/CategoryField.js";
import { createImageField } from "./postForm/ImageField.js";

// 글 작성 화면(#/write)을 그리는 함수
// 위에서부터: ← 목록 / 새 글 / 이미지 / 카테고리 / 제목 / 본문 / 저장
export const renderPostForm = () => {
  const $app = document.getElementById("app");

  // 뒤로가기 버튼: 누르면 목록(#/)으로
  const $back = createEl("button", "post-detail-back", "← 목록");
  $back.addEventListener("click", () => {
    location.hash = "#/";
  });
  $app.appendChild($back);

  // 작성 폼 전체를 담는 상자 (영역들은 맨 아래에서 순서대로 넣음)
  const $postForm = createEl("div", "post-form");
  const $formTitle = createEl("h2", "form-title", "새 글");

  // 포스트 이미지 영역
  const imageField = createImageField();

  // 포스트 카테고리 영역
  const categoryField = createCategoryField();

  // 포스트 제목 영역: 라벨 + 입력칸(input)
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

  // 포스트 본문 영역: 라벨 + 입력칸(textarea)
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

  // 영역들을 화면 순서대로 폼에 넣고, 폼을 $app에 붙임
  $postForm.append(
    $formTitle,
    imageField.$el,
    categoryField.$el,
    $postFormTitleArea,
    $postFormContentArea,
    $postFormSave,
  );
  $app.append($postForm);
};
