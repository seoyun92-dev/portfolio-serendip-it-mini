export const fetchPosts = async () => {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("데이터를 불러오지 못했습니다.");
    return await response.json();
  } catch (error) {
    console.error(error);
  }
};
