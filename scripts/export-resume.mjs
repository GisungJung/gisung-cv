// src/data/resume.ts 의 내용을 챗봇 Lambda가 읽는 lambda/resume.json 으로 내보낸다.
// 이력서 내용을 고친 뒤에는 `pnpm export:resume` 을 실행하고 Lambda의 resume.json 을 다시 올린다.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resume } from '../src/data/resume.ts';

// 화면 표시에만 쓰는 값은 뺀다
const { photo: _photo, projects, ...rest } = resume;
const data = {
  ...rest,
  projects: projects.map(({ id: _id, featured: _featured, ...project }) => project),
};

const out = fileURLToPath(new URL('../lambda/resume.json', import.meta.url));
writeFileSync(out, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`${out} 에 저장했습니다 (프로젝트 ${data.projects.length}건)`);
