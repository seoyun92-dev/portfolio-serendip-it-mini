import { fetchPosts } from "./api.js";
import { router } from "./router.js";
import { setData } from "./state.js";

const init = async () => {
  const data = await fetchPosts();

  if (!data) return; // 실패하면 data가 undefined라서 여기서 멈춤
  setData(data);
  router(data); // 처음 한 번
  window.addEventListener("hashchange", () => router(data)); // 주소가 바뀔 때마다
};

init();
