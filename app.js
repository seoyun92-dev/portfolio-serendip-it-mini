const fetchPosts = async () => {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("데이터를 불러오지 못했습니다.");
    return await response.json();
  } catch (error) {
    console.error(error);
  }
};

const renderPosts = (posts) => {
  const $app = document.getElementById("app");
  const $postList = createEl("ul", "post-list");
  posts.forEach((post) => {
    const $postTitle = createEl("li", "post-title", post.title);
    $postList.appendChild($postTitle);
  });
  $app.appendChild($postList);
};

function createEl(tag, className, text) {
  const $tag = document.createElement(tag);
  if (className) $tag.className = className;
  if (text) $tag.textContent = text;
  return $tag;
}

const init = async () => {
  const data = await fetchPosts();

  if (!data) return; // 실패하면 data가 undefined라서 여기서 멈춤

  renderPosts(data.posts); // 글 5개 배열
};

init();
