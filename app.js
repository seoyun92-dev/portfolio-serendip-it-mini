import { fetchPosts } from "./api.js";
import { renderPosts } from "./components/PostList.js";

const init = async () => {
  const data = await fetchPosts();

  if (!data) return; // 실패하면 data가 undefined라서 여기서 멈춤

  renderPosts(data.posts); // 글 5개 배열
};

init();
