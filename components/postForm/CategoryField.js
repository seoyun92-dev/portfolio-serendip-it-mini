import { createEl } from "../../dom.js";
import { state } from "../../state.js";

export const createCategoryField = () => {
  const $app = document.getElementById("app");

  // 포스트 카테고리 영역: 라벨 + 칸(button)
  const $postFormCategoryArea = createEl("div", "post-form-category-area");
  const $postFormCategoryLabel = createEl(
    "label",
    "post-form-label",
    "카테고리",
  );
  $postFormCategoryLabel.htmlFor = "post-form-category-input";
  const $postFormCategoryInput = createEl("button", "post-form-category-input");
  $postFormCategoryInput.id = "post-form-category-input";
  const $postFormCategoryError = createEl("p", "post-form-error");
  $postFormCategoryArea.append(
    $postFormCategoryLabel,
    $postFormCategoryInput,
    $postFormCategoryError,
  );

  let selectedCategoryId = null;

  // 카테고리 칸을 누르면 → 배경 + 선택 창을 "새로 만들어" 붙임
  $postFormCategoryInput.addEventListener("click", () => {
    // 1. 배경(화면 전체를 덮는 반투명 막)과 선택 창 만들기
    //    $app에 붙여도 CSS의 position: fixed 때문에 화면 전체 기준으로 자리를 잡음
    //    (body가 아니라 $app에 붙여서, 라우터가 화면을 바꿀 때 같이 지워짐)
    const $selectCategoryBackdrop = createEl("div", "select-category-backdrop");
    const $selectCategoryModal = createEl("section", "select-category-modal");

    // 2. 닫기 함수
    const closeModal = () => {
      $selectCategoryBackdrop.remove();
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
    $app.append($selectCategoryBackdrop, $selectCategoryModal);

    // 모달 body에 그룹, 카테고리 그리기
    const $selectCategoryBody = $selectCategoryModal.querySelector(
      ".select-category-body",
    );
    const categories = state.data.categories;
    const groups = categories.filter((category) => !category.parentId);

    groups.forEach((group) => {
      const $selectCategoryGroup = createEl("div", "select-category-group", group.name);
      $selectCategoryBody.append($selectCategoryGroup);

      // 이 그룹(group)에 속한 카테고리만 거르기
      const groupCategories = categories.filter(
        (category) => category.parentId === group.id,
      );

      // 그룹의 카테고리들을 담을 상자 (들여쓰기·세로선용)
      const $selectCategoryList = createEl("div", "select-category-list");
      $selectCategoryBody.append($selectCategoryList);

      // 거른 카테고리 이름을 그룹 이름 아래에 붙이기
      groupCategories.forEach((category) => {
        const $selectCategoryItem = createEl("button", "select-category-item");
        if (category.id === selectedCategoryId)
          $selectCategoryItem.classList.add("active");
        const $selectCategoryDot = createEl("span", "select-category-dot");
        $selectCategoryDot.style.background = category.color;
        const $selectCategoryName = createEl("span", "select-category-name", category.name);
        $selectCategoryItem.append($selectCategoryDot, $selectCategoryName);
        $selectCategoryList.append($selectCategoryItem);

        $selectCategoryItem.addEventListener("click", () => {
          selectedCategoryId = category.id;
          $postFormCategoryInput.textContent = `${group.name} > ${category.name}`;
          $postFormCategoryError.textContent = "";
          closeModal();
        });
      });
    });

    // 4. 닫는 방법 두 가지: ✕ 버튼, 배경 누르기
    const $selectCategoryClose = $selectCategoryModal.querySelector(".select-category-close");
    $selectCategoryClose.addEventListener("click", closeModal);
    $selectCategoryBackdrop.addEventListener("click", closeModal);
  });

  return {
    $el: $postFormCategoryArea,
    getValue: () => selectedCategoryId,
    setError: (message) => ($postFormCategoryError.textContent = message),
  };
};
