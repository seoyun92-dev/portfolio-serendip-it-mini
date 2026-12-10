import { createEl } from "../dom.js";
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
  const $formTitle = createEl("h2", "form-title", "새 글");

  // 포스트 이미지 영역
  const $postFormImages = createEl("div", "post-form-images", "이미지");

  // 포스트 카테고리 영역: 라벨 + 칸(button)
  const $postFormCategoriesArea = createEl("div", "post-form-categories-area");
  const $postFormCategoriesLabel = createEl(
    "label",
    "post-form-categories-label",
    "카테고리",
  );
  $postFormCategoriesLabel.htmlFor = "post-form-categories";
  const $postFormCategories = createEl("button", "post-form-categories");
  $postFormCategories.id = "post-form-categories";
  $postFormCategoriesArea.append($postFormCategoriesLabel, $postFormCategories);

  let selectedCategoryId = null;

  // 카테고리 칸을 누르면 → 배경 + 선택 창을 "새로 만들어" 붙임
  $postFormCategories.addEventListener("click", () => {
    // 1. 배경(화면 전체를 덮는 반투명 막)과 선택 창 만들기
    //    $app에 붙여도 CSS의 position: fixed 때문에 화면 전체 기준으로 자리를 잡음
    //    (body가 아니라 $app에 붙여서, 라우터가 화면을 바꿀 때 같이 지워짐)
    const $postFormBackground = createEl("div", "post-form-background");
    const $selectCategoryModal = createEl("section", "select-category-modal");

    // 2. 닫기 함수
    const closeModal = () => {
      $postFormBackground.remove();
      $selectCategoryModal.remove();
    };

    // 3. 선택 창 안의 고정된 틀은 HTML 문자열로 한 번에 넣음
    //    (글자가 바뀌지 않는 부분만! 데이터로 만드는 카테고리 버튼은 createEl로)
    $selectCategoryModal.innerHTML = `
      <div class="select-category-header">
        <h3>카테고리 선택</h3>
        <button class="select-category-close" aria-label="닫기">✕</button>
      </div>
      <div class="select-category-body"></div>`;
    $app.append($postFormBackground, $selectCategoryModal);

    // 모달 body에 그룹, 카테고리 그리기
    const $modalBody = $selectCategoryModal.querySelector(
      ".select-category-body",
    );
    const categories = state.data.categories;
    const groups = categories.filter((category) => !category.parentId);

    groups.forEach((group) => {
      const $groupName = createEl("div", "select-category-group", group.name);
      $modalBody.append($groupName);

      // 이 그룹(group)에 속한 카테고리만 거르기
      const groupCategories = categories.filter(
        (category) => category.parentId === group.id,
      );

      // 그룹의 카테고리들을 담을 상자 (들여쓰기·세로선용)
      const $categoryList = createEl("div", "select-category-list");
      $modalBody.append($categoryList);

      // 거른 카테고리 이름을 그룹 이름 아래에 붙이기
      groupCategories.forEach((category) => {
        const $category = createEl("button", "select-category-item");
        if (category.id === selectedCategoryId)
          $category.classList.add("active");
        const $dot = createEl("span", "select-category-dot");
        $dot.style.background = category.color;
        const $name = createEl("span", "select-category-name", category.name);
        $category.append($dot, $name);
        $categoryList.append($category);

        $category.addEventListener("click", () => {
          selectedCategoryId = category.id;
          $postFormCategories.textContent = `${group.name} > ${category.name}`;
          closeModal();
        });
      });
    });

    // 4. 닫는 방법 두 가지: ✕ 버튼, 배경 누르기
    const $close = $selectCategoryModal.querySelector(".select-category-close");
    $close.addEventListener("click", closeModal);
    $postFormBackground.addEventListener("click", closeModal);
  });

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
    $postFormImages,
    $postFormCategoriesArea,
    $postFormTitleArea,
    $postFormContentArea,
    $postFormSave,
  );
  $app.append($postForm);
};
