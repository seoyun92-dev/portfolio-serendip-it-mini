const STORAGE_KEY = "serendip-it-mini:posts";

export const loadSavedPosts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const savePosts = (post) => {
  const savedPosts = loadSavedPosts();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedPosts, post]));
};
