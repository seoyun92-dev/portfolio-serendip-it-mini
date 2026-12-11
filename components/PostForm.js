import { createEl } from "../dom.js";
import { savePosts } from "../utils/storage.js";
import { createCategoryField } from "./postForm/CategoryField.js";
import { createImageField } from "./postForm/ImageField.js";
import { state } from "../state.js";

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
  const $postFormHeading = createEl("h2", "post-form-heading", "새 글");

  // 포스트 이미지 영역
  const imageField = createImageField();

  // 포스트 카테고리 영역
  const categoryField = createCategoryField();

  // 포스트 제목 영역: 라벨 + 입력칸(input)
  const $postFormTitleArea = createEl("div", "post-form-title-area");
  const $postFormTitleLabel = createEl("label", "post-form-label", "제목");
  $postFormTitleLabel.htmlFor = "post-form-title-input";
  const $postFormTitleInput = createEl("input", "post-form-title-input");
  $postFormTitleInput.id = "post-form-title-input";
  $postFormTitleInput.placeholder = "제목을 입력하세요.";
  const $postFormTitleError = createEl("p", "post-form-error");
  $postFormTitleInput.addEventListener("input", () => {
    $postFormTitleError.textContent = "";
  });
  $postFormTitleArea.append(
    $postFormTitleLabel,
    $postFormTitleInput,
    $postFormTitleError,
  );

  // 포스트 본문 영역: 라벨 + 입력칸(textarea)
  const $postFormContentArea = createEl("div", "post-form-content-area");
  const $postFormContentLabel = createEl("label", "post-form-label", "본문");
  $postFormContentLabel.htmlFor = "post-form-content-input";
  const $postFormContentInput = createEl("textarea", "post-form-content-input");
  $postFormContentInput.id = "post-form-content-input";
  $postFormContentInput.placeholder = "내용을 입력하세요.";
  const $postFormContentError = createEl("p", "post-form-error");
  $postFormContentInput.addEventListener("input", () => {
    $postFormContentError.textContent = "";
  });
  $postFormContentArea.append(
    $postFormContentLabel,
    $postFormContentInput,
    $postFormContentError,
  );

  // 포스트 저장 버튼 영역
  const $postFormSave = createEl("button", "post-form-save", "저장");
  // 저장 실패(용량 초과) 문구: 저장 버튼 바로 아래
  const $postFormSaveError = createEl("p", "post-form-error");
  $postFormSave.addEventListener("click", () => {
    // 다시 눌렀을 때 이전 실패 문구가 남지 않도록 먼저 비움
    $postFormSaveError.textContent = "";
    let isValid = true;
    if (imageField.getValue().length === 0) {
      imageField.setError("사진을 1장 이상 올려주세요.");
      isValid = false;
    }

    if (categoryField.getValue() === null) {
      categoryField.setError("카테고리를 선택해주세요.");
      isValid = false;
    }

    if ($postFormTitleInput.value.trim() === "") {
      $postFormTitleError.textContent = "제목을 입력해주세요.";
      isValid = false;
    }

    if ($postFormContentInput.value.trim() === "") {
      $postFormContentError.textContent = "본문을 입력해주세요.";
      isValid = false;
    }

    if (!isValid) return;

    const maxId = Math.max(...state.data.posts.map((post) => post.id));
    const post = {
      id: maxId + 1,
      categoryId: categoryField.getValue(),
      title: $postFormTitleInput.value.trim(),
      content: $postFormContentInput.value.trim(),
      images: imageField.getValue(),
      createdAt: formatDate(),
    };

    // localStorage가 꽉 차면 setItem이 에러를 던짐
    // → 저장에 성공했을 때만 state에 넣고 목록으로 이동
    try {
      savePosts(post);
    } catch (error) {
      console.error(error);
      $postFormSaveError.textContent =
        "저장 공간이 부족해요. 사진 수를 줄여 주세요.";
      return;
    }
    state.data.posts.unshift(post);
    location.hash = "#/";
  });

  // 영역들을 화면 순서대로 폼에 넣고, 폼을 $app에 붙임
  $postForm.append(
    $postFormHeading,
    imageField.$el,
    categoryField.$el,
    $postFormTitleArea,
    $postFormContentArea,
    $postFormSave,
    $postFormSaveError,
  );
  $app.append($postForm);
};

const formatDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
