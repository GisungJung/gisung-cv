import type { Project } from './data/resume';

interface Props {
  project: Project;
  headingLevel: 'h2' | 'h3';
  headingId?: string;
}

/** "제목: 설명" 형태의 업무는 제목을 굵게 보여 줘서 훑어보기 쉽게 한다. */
function Task({ text }: { text: string }) {
  const i = text.indexOf(': ');
  if (i < 0 || i > 28) return <>{text}</>;
  return (
    <>
      <strong>{text.slice(0, i)}</strong>
      <span className="task-desc">{text.slice(i + 2)}</span>
    </>
  );
}

/** 프로젝트 상세 본문. 모달과 인쇄용 펼침 양쪽에서 같이 쓴다. */
export default function ProjectDetail({ project: p, headingLevel: H, headingId }: Props) {
  const meta = [p.company, p.kind, p.period].filter(Boolean).join(' · ');
  return (
    <>
      <header className="detail-head">
        <H id={headingId} className="detail-title">{p.name}</H>
        <p className="meta">{meta}</p>
      </header>

      <dl className="detail-grid">
        <div>
          <dt>개요</dt>
          <dd>{p.summary}</dd>
        </div>
        <div>
          <dt>주요 업무</dt>
          <dd>
            <ul className="bullets">
              {p.tasks.map((t) => (
                <li key={t}><Task text={t} /></li>
              ))}
            </ul>
          </dd>
        </div>
        {p.lesson && (
          <div>
            <dt>배운 점</dt>
            <dd>{p.lesson}</dd>
          </div>
        )}
        {p.url && (
          <div>
            <dt>URL</dt>
            <dd>
              <a href={p.url} target="_blank" rel="noreferrer">{p.url}</a>
            </dd>
          </div>
        )}
        <div>
          <dt>기술</dt>
          <dd>
            <ul className="tags">
              {p.stack.map((s) => (
                <li key={s} className="tag">{s}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </>
  );
}
