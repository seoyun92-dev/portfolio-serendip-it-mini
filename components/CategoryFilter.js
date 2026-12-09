import { createEl } from "../dom.js";
import { setFilter, state } from "../state.js";
import { renderPosts } from "./PostList.js";

// 필터 영역(.filter-area)을 통째로 다시 그리는 함수
// 버튼을 누르면 state.filter를 바꾸고 → 이 함수로 필터를, renderPosts로 목록을 다시 그림
// (다시 그릴 때마다 버튼이 새로 만들어지므로 active 같은 클래스도 만들 때 매번 붙여야 함)
export function renderCategoryFilter() {
  const categories = state.data.categories;
  // parentId가 없는 카테고리 = 최상위 그룹 (개발, 인프라, 기록)
  const groups = categories.filter((category) => !category.parentId);

  // 선택한 그룹 id: 그룹이면 그 id, 카테고리면 그 부모의 id, 전체면 null
  // t === "cat"일 때 id는 '카테고리 id'라서 그대로 쓰면 안 되고, 부모(parentId)를 찾아야 함
  // → 하위 카테고리 줄을 어느 그룹 걸로 보여줄지 정하는 값
  const { t, id } = state.filter;
  let selectedGroupId = null;
  if (t === "group") selectedGroupId = id;
  if (t === "cat") {
    selectedGroupId = categories.find((c) => c.id === id).parentId;
  }

  // 이전에 그린 버튼을 모두 지우고 새로 그림
  const $filterArea = document.querySelector(".filter-area");
  $filterArea.replaceChildren();
  const $groupCategories = createEl("div", "group-categories");
  $filterArea.appendChild($groupCategories);

  // 그룹 줄: "전체" 버튼 + 그룹 버튼들
  const $tGroup = createEl("button", "group", "전체");
  if (t === "all") $tGroup.classList.add("active");
  $tGroup.addEventListener("click", () => {
    setFilter("all", null);
    renderCategoryFilter();
    renderPosts();
  });
  $groupCategories.appendChild($tGroup);
  groups.forEach((group) => {
    const $group = createEl("button", "group", group.name);
    if (t === "group" && id === group.id) {
      // 이 그룹을 직접 선택함 → 진하게
      $group.classList.add("active");
    } else if (t === "cat" && selectedGroupId === group.id) {
      // 이 그룹 안의 카테고리를 선택함 → 연하게 (어느 그룹 소속인지 표시)
      $group.classList.add("active-parent");
    }
    $group.addEventListener("click", () => {
      setFilter("group", group.id);
      renderCategoryFilter();
      renderPosts();
    });
    $groupCategories.appendChild($group);
  });
  // "전체"면 하위 카테고리 줄을 만들지 않고 여기서 끝
  if (!selectedGroupId) return;

  // 하위 카테고리: 컨테이너는 한 번만 만들고 버튼을 그 안에 붙임
  const $subCategories = createEl("div", "sub-category");
  $filterArea.appendChild($subCategories);
  categories.forEach((category) => {
    if (category.parentId === selectedGroupId) {
      // 선택한 그룹에 속한 카테고리만 버튼으로 만듦
      const $category = createEl("button", "category");
      // 선택된 카테고리는 만들 때 active를 붙임
      // (클릭 핸들러 안에서 붙이면 안 됨: 클릭 시점의 t, id는 '클릭 전' 값이고, 어차피 다시 그리면서 사라짐)
      if (t === "cat" && id === category.id) {
        $category.classList.add("active");
      }
      const $dot = createEl("span", "category-dot");
      $dot.style.background = category.color;
      $category.appendChild($dot);
      const $categoryName = createEl("span", "category-name", category.name);
      $category.appendChild($categoryName);
      $category.addEventListener("click", () => {
        setFilter("cat", category.id);
        renderCategoryFilter();
        renderPosts();
      });
      $subCategories.appendChild($category);
    }
  });
}
