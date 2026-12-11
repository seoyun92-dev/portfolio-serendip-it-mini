import { fetchPosts } from "./api.js";
import { router } from "./router.js";
import { setData } from "./state.js";
import { loadSavedPosts } from "./utils/storage.js";
import { createEl } from "./dom.js";

const init = async () => {
  const $app = document.getElementById("app");
  const $loadingContainer = createEl("div", "loading-container");
  const $loadingSpinner = createEl("div", "loading-spinner");
  const $loadingText = createEl("p", "loading-text", "글을 불러오는 중이에요");
  $loadingContainer.append($loadingSpinner, $loadingText);
  $app.append($loadingContainer);

  const data = await fetchPosts();

  if (!data) {
    $app.replaceChildren(); // 로딩 지우기 (라우터가 안 불리니 직접)
    // 에러 문구 + 다시 시도 버튼 만들어서 $app에 붙이기
    const $loadingErrorContainer = createEl("div", "loading-error-container");
    const $loadingErrorText = createEl(
      "p",
      "loading-error-text",
      "글을 불러오지 못했어요.",
    );
    const $loadingErrorHint = createEl(
      "p",
      "loading-error-hint",
      "잠시 후 다시 시도해주세요.",
    );
    const $loadingErrorRetry = createEl(
      "button",
      "loading-error-retry",
      "다시 시도",
    );
    $loadingErrorRetry.addEventListener("click", () => {
      location.reload();
    });
    $loadingErrorContainer.append(
      $loadingErrorText,
      $loadingErrorHint,
      $loadingErrorRetry,
    );
    $app.append($loadingErrorContainer);
    return;
  }
  const savedPosts = loadSavedPosts();
  data.posts = [...data.posts, ...savedPosts].sort((a, b) => b.id - a.id);
  setData(data);
  router(data); // 처음 한 번
  window.addEventListener("hashchange", () => router(data)); // 주소가 바뀔 때마다
};

init();
