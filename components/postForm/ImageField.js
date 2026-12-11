import { createEl } from "../../dom.js";

export const createImageField = () => {
  let selectedImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFxeuOHOKNA4m3LWBD-V1wnH6v0Gvd8Pxc4LKwdtyD9w&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLZdtK0lN1hgcOGMx4CvyF7-I4ulOzflR5HA_JqzOieQ&s=10",
  ]; // 고른 사진 (최대 3장, 0번이 대표)

  const $postFormImagesArea = createEl("div", "post-form-images-area");
  const $postFormImagesLabel = createEl("p", "post-form-images-label");
  const $postFormImages = createEl("div", "post-form-images");

  const $postFormImagesInput = createEl("input", "post-form-images-input");
  $postFormImagesInput.type = "file";
  $postFormImagesInput.accept = "image/*";
  $postFormImagesInput.multiple = true;
  $postFormImagesInput.hidden = true;
  $postFormImagesArea.append($postFormImagesInput);

  const $postFormImagesHint = createEl(
    "p",
    "post-form-images-hint",
    "첫 번째 사진이 목록의 대표 이미지가 돼요",
  );

  const renderImages = () => {
    // 사진줄 초기화(비우기)
    $postFormImages.replaceChildren();

    // 라벨 글자 바꾸기
    $postFormImagesLabel.textContent = `이미지 ${selectedImages.length}/3`;

    // 사진 그리기
    selectedImages.forEach((url) => {
      const $postFormImage = createEl("img", "post-form-image");
      $postFormImage.src = url;
      $postFormImages.append($postFormImage);
    });

    // 사진이 3장보다 적으면 "사진 추가" 칸 붙이기
    if (selectedImages.length < 3) {
      const $postFormImageAdd = createEl(
        "button",
        "post-form-image-add",
        "사진 추가",
      );
      $postFormImages.append($postFormImageAdd);
    }
  };

  renderImages();

  $postFormImagesArea.append(
    $postFormImagesLabel,
    $postFormImages,
    $postFormImagesHint,
  );
  return { $el: $postFormImagesArea, getValue: () => selectedImages };
};
