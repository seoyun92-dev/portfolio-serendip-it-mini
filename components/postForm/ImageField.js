import { createEl } from "../../dom.js";
import { resizeImage, readAsDataURL, MAX_GIF_SIZE } from "../../utils/image.js";

export const createImageField = () => {
  let selectedImages = []; // 고른 사진 (최대 3장, 0번이 대표)

  const $postFormImagesArea = createEl("div", "post-form-images-area");
  const $postFormImagesLabel = createEl("p", "post-form-images-label");
  const $postFormImages = createEl("div", "post-form-images");

  const $postFormImagesInput = createEl("input", "post-form-images-input");
  $postFormImagesInput.type = "file";
  $postFormImagesInput.accept = "image/*";
  $postFormImagesInput.multiple = true;
  $postFormImagesInput.hidden = true;
  // 사진을 고르면: 남은 칸만큼만 배열에 넣고 → 다시 그리기
  // (input은 한 번만 만들기 때문에 이벤트도 renderImages 밖에서 한 번만 검)
  $postFormImagesInput.addEventListener("change", async () => {
    // 에러메시지 초기화
    $postFormImagesError.textContent = "";
    // files는 진짜 배열이 아니라서 스프레드로 배열로 바꿈
    const files = [...$postFormImagesInput.files];
    // 남은 칸 수. 추가 버튼은 3장 미만일 때만 보이지만,
    // 파일 창에서는 여러 장을 한 번에 고를 수 있어서 3장을 넘을 수 있음
    // 예) 2장 있을 때 3장 고르기 → left = 1 → 앞의 1장만 넣음
    const left = 3 - selectedImages.length;
    // 고른 게 left보다 적으면 있는 만큼만
    for (const file of files.slice(0, left)) {
      let src = "";
      if (file.type === "image/gif") {
        if (file.size > MAX_GIF_SIZE) {
          $postFormImagesError.textContent = "GIF는 1MB까지 올릴 수 있어요.";
          continue;
        }
        src = await readAsDataURL(file);
      } else {
        src = await resizeImage(file);
      }
      selectedImages.push(src);
    }
    // 같은 사진을 지웠다가 다시 골라도 change가 실행되도록 비움
    $postFormImagesInput.value = "";
    renderImages();
  });

  $postFormImagesArea.append($postFormImagesInput);

  const $postFormImagesHint = createEl(
    "p",
    "post-form-images-hint",
    "첫 번째 사진이 목록의 대표 이미지가 돼요",
  );

  const $postFormImagesError = createEl("p", "post-form-images-error");

  const renderImages = () => {
    // 사진줄 초기화(비우기)
    $postFormImages.replaceChildren();

    // 라벨 글자 바꾸기
    $postFormImagesLabel.textContent = `이미지 ${selectedImages.length}/3`;

    // 사진 그리기
    selectedImages.forEach((url, idx) => {
      const $postFormImageItem = createEl("div", "post-form-image-item");
      const $postFormImage = createEl("img", "post-form-image");
      $postFormImage.src = url;

      // 삭제 버튼 표시
      const $postFormImageRemove = createEl(
        "button",
        "post-form-image-remove",
        "✕",
      );
      $postFormImageRemove.setAttribute("aria-label", "사진 삭제");
      $postFormImageRemove.addEventListener("click", () => {
        selectedImages = selectedImages.filter((_, i) => i !== idx);
        renderImages();
      });

      $postFormImageItem.append($postFormImage, $postFormImageRemove);

      // 첫번째 사진 대표사진 표시
      if (idx === 0) {
        const $postFormImageBadge = createEl(
          "span",
          "post-form-image-badge",
          "대표",
        );
        $postFormImageItem.append($postFormImageBadge);
      }

      $postFormImages.append($postFormImageItem);
    });

    // 사진이 3장보다 적으면 "사진 추가" 칸 붙이기
    if (selectedImages.length < 3) {
      const $postFormImageAdd = createEl(
        "button",
        "post-form-image-add",
        "사진 추가",
      );
      $postFormImageAdd.addEventListener("click", () => {
        $postFormImagesInput.click();
      });
      $postFormImages.append($postFormImageAdd);
    }
  };

  renderImages();

  $postFormImagesArea.append(
    $postFormImagesLabel,
    $postFormImages,
    $postFormImagesError,
    $postFormImagesHint,
  );
  return {
    $el: $postFormImagesArea,
    getValue: () => selectedImages,
    setError: (message) => ($postFormImagesError.textContent = message),
  };
};
