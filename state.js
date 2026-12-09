export const state = {
  data: null, // 나중에 fetch 결과를 담음
  filter: { t: "all", id: null }, // 처음은 전체
};

export const setData = (data) => {
  state.data = data;
};

export const setFilter = (t, id = null) => {
  state.filter = { t, id };
};
