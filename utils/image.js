// 사진 파일 → 긴 변 maxSize px로 줄인 JPEG 문자열(data URL)
// 사진을 불러오는 데 시간이 걸려서 Promise로 돌려줌 → 쓰는 쪽에서 await
export const resizeImage = (file, maxSize = 800, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file); // 파일을 img가 읽을 수 있는 임시 주소로

    // 사진이 다 불러와지면 실행
    img.onload = () => {
      // 1. 줄일 크기 계산: 긴 변이 maxSize가 되도록 (원래 더 작으면 그대로)
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const width = Math.round(img.width * scale);
      const height = Math.round(img.height * scale);

      // 2. 그 크기의 캔버스(그림판)를 만들고 사진을 줄여서 그림
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);

      // 3. 그림판에 그린 걸 JPEG 문자열로 꺼냄
      URL.revokeObjectURL(url); // 다 쓴 임시 주소는 정리
      resolve(canvas.toDataURL("image/jpeg", quality));
    };

    // 사진을 못 읽으면(깨진 파일 등) 에러로
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("사진을 불러오지 못했어요."));
    };

    img.src = url; // 여기서 불러오기 시작 → 끝나면 onload
  });
};

// 파일 → 그대로 문자열(data URL)로 (GIF처럼 줄이면 안 되는 파일용)
export const readAsDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result); // 다 읽으면 결과 문자열
    reader.onerror = () => reject(new Error("파일을 읽지 못했어요."));
    reader.readAsDataURL(file); // 여기서 읽기 시작 → 끝나면 onload
  });
};

export const MAX_GIF_SIZE = 1024 * 1024; // 1MB (file.size는 바이트 단위)
