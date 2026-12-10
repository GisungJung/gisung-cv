# gisung-cv

이력서 · 경력기술서 포트폴리오 사이트입니다. Vite + React + TypeScript로 만든 정적 사이트이며 AWS Amplify Hosting으로 배포합니다.

## 실행

```bash
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # dist/ 에 빌드
```

## 내용 수정

모든 내용은 `src/data/resume.ts` 한 파일에 있습니다.

- `featured`: 값(1, 2, 3)이 있는 프로젝트는 대표 프로젝트로 크게 표시됩니다.
- `highlights`: 대표 카드에 바로 보이는 핵심 기여입니다.
- `tasks`: `제목: 설명` 형태로 쓰면 상세 창에서 제목이 굵게 표시됩니다.

프로필 사진은 `public/profile.jpg` 입니다.

## 구조

- `src/App.tsx`: 페이지 레이아웃 (사이드바, 경력, 프로젝트 카드)
- `src/ProjectModal.tsx`: 프로젝트 상세 창. 주소의 `#프로젝트id`와 연동됩니다.
- `src/ProjectDetail.tsx`: 상세 본문. 화면의 상세 창과 PDF 출력이 함께 씁니다.
- `src/styles.css`: 화면 및 인쇄(PDF) 스타일
- `amplify.yml`: Amplify 빌드 설정
