# serendip-it-mini

프레임워크 없이 바닐라 JavaScript로 만든 블로그 미니 SPA입니다. 글을 카테고리별로 모아 보고, 사진을 첨부해 새 글을 쓸 수 있습니다.

🔗 배포: https://seoyun92-dev.github.io/portfolio-serendip-it-mini/

## 화면

| 글 목록 | 글 상세 | 글 작성 |
|---|---|---|
| <img src="docs/screen-list.png" width="240" alt="글 목록"> | <img src="docs/screen-detail.png" width="240" alt="글 상세"> | <img src="docs/screen-write.png" width="240" alt="글 작성"> |

## 주요 기능

| 화면 | 주소 | 기능 |
|---|---|---|
| 글 목록 | `#/` | 그룹 › 카테고리 2단계 필터, 사진 넘겨 보기 |
| 글 상세 | `#/posts/{id}` | 글과 사진 보기, 목록으로 돌아가기 |
| 글 작성 | `#/write` | 사진 최대 3장(첫 장이 대표), 카테고리 선택, 입력 검증, 저장 |

- 글을 불러오는 동안 로딩 표시, 불러오기에 실패하면 다시 시도 버튼
- 작성한 글은 서버 없이 브라우저의 localStorage에 저장합니다. 그 브라우저에서만 보입니다.

## 사용 기술

- HTML, CSS, JavaScript (ES Modules)
- GitHub Pages

## 폴더 구조

```
├─ index.html
├─ app.js          시작: 데이터 불러오기, 로딩·에러 처리
├─ router.js       주소(hash)에 따라 화면 선택
├─ state.js        글 데이터와 필터 상태
├─ api.js          data.json 불러오기
├─ dom.js          요소를 만드는 공통 함수
├─ components/     목록, 상세, 필터, 작성 화면
├─ utils/          사진 줄이기, localStorage
├─ data.json       샘플 글과 카테고리
└─ images/         샘플 이미지
```

## 실행 방법

`index.html`을 파일로 바로 열면 `fetch`가 막히므로 로컬 서버로 열어야 합니다. VS Code의 Live Server를 사용했습니다.

## 고민하고 해결한 것

- **사진 용량**: localStorage는 약 5MB까지만 저장할 수 있어, 사진을 긴 변 800px JPEG로 줄여 저장합니다. GIF는 줄이면 움직임이 사라져 그대로 넣되 1MB까지만 받습니다.
- **여러 장 처리**: `forEach`는 `await`를 기다리지 않아 `for...of`로 바꿨습니다.
- **없는 글 주소**: `location.replace`로 목록에 돌려보내, 뒤로 가기를 눌러도 없는 주소로 돌아가지 않습니다.
- **카테고리 선택 창**: `body`가 아니라 `#app`에 붙여, 화면이 바뀌면 함께 지워지게 했습니다.

## 범위에서 뺀 것

글 수정·삭제와 마크다운 렌더링은 제외했습니다. 다음 프로젝트인 Serendip.IT에서 서버와 함께 구현할 예정입니다.
