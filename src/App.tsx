import { useEffect, useState } from 'react';
import { resume, type Career, type Project } from './data/resume';
import ChatWidget from './ChatWidget';
import ProjectDetail from './ProjectDetail';
import ProjectModal from './ProjectModal';

function findProject(hash: string): Project | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  return resume.projects.find((p) => p.id === id) ?? null;
}

/** 열린 프로젝트를 주소의 #id와 맞춰 둔다. 링크 공유와 뒤로 가기가 그대로 동작한다. */
function useHashProject() {
  const [project, setProject] = useState(() => findProject(location.hash));
  useEffect(() => {
    const onChange = () => setProject(findProject(location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const close = () => {
    history.pushState(null, '', location.pathname + location.search);
    setProject(null);
  };
  return { project, close };
}

function CareerList({ items, muted }: { items: Career[]; muted?: boolean }) {
  return (
    <ol className={muted ? 'timeline muted' : 'timeline'}>
      {items.map((c) => (
        <li key={c.company} className={c.current ? 'current' : undefined}>
          <div className="row-head">
            <h3>{c.company} · {c.title}</h3>
            <span className="meta">{c.period}</span>
          </div>
          {c.highlights.length > 0 && (
            <ul className="bullets">
              {c.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  const { project, close } = useHashProject();
  const r = resume;
  const featured = r.projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
  const others = r.projects.filter((p) => !p.featured);

  useEffect(() => {
    document.title = `${r.name} · ${r.role}`;
  }, [r.name]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="profile">
          {r.photo ? (
            <img className="avatar" src={r.photo} alt={`${r.name} 프로필 사진`} />
          ) : (
            <div className="avatar avatar-empty" aria-hidden="true">
              {r.name.replace(/[[\]]/g, '').slice(0, 1)}
            </div>
          )}
          <div>
            <h1>{r.name}</h1>
            <p className="role">{r.role}</p>
          </div>
          <p className="tagline">{r.tagline}</p>
        </div>

        <section>
          <h2 className="side-heading">연락처</h2>
          <ul className="plain">
            {r.contacts.map((c) => (
              <li key={c.label}>
                <span className="sr-only">{c.label}: </span>
                {c.href ? <a href={c.href}>{c.value}</a> : c.value}
              </li>
            ))}
          </ul>
        </section>

        <nav className="side-nav no-print" aria-label="섹션 바로가기">
          <a href="#intro">소개</a>
          <a href="#skills">기술</a>
          <a href="#career">경력</a>
          <a href="#projects">프로젝트</a>
          <a href="#education">학력</a>
          <a href="#certificates">자격증</a>
          <a href="#activities">교육 · 활동</a>
        </nav>

        <button type="button" className="btn-primary no-print" onClick={() => window.print()}>
          이력서 PDF 저장
        </button>
      </aside>

      <main className="content">
        <section id="intro">
          <h2 className="section-title">소개</h2>
          <div className="intro">
            {r.intro.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2 className="section-title">기술</h2>
          <dl className="skills">
            {r.skillGroups.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>
                  <ul className="tags">
                    {g.items.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="career">
          <h2 className="section-title">경력</h2>
          <CareerList items={r.careers} />
          <h3 className="sub-title">개발자 전향 이전</h3>
          <CareerList items={r.earlierCareers} muted />
        </section>

        <section id="projects">
          <h2 className="section-title print-only">프로젝트 · 경력기술서</h2>
          <div className="row-head no-print">
            <h2 className="section-title">대표 프로젝트</h2>
            <span className="meta no-print">카드를 누르면 상세를 볼 수 있습니다</span>
          </div>

          <div className="featured no-print">
            {featured.map((p) => (
              <a key={p.id} className="card card-featured" href={`#${p.id}`}>
                <span className="card-top">
                  <span className="meta">{p.company}{p.period ? ` · ${p.period}` : ''}</span>
                  <span className="tag tag-main">{p.kind}</span>
                </span>
                <span className="featured-title">{p.name}</span>
                <span className="card-summary">{p.summary}</span>
                {p.highlights && (
                  <ul className="bullets">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <span className="tags">
                  {p.stack.slice(0, 7).map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                  {p.url && <span className="tag tag-live">서비스 운영 중</span>}
                </span>
              </a>
            ))}
          </div>

          <h3 className="sub-title no-print">그 외 프로젝트</h3>
          <div className="cards no-print">
            {others.map((p) => (
              <a key={p.id} className="card" href={`#${p.id}`}>
                <span className="card-top">
                  <span className="meta">{p.company}{p.period ? ` · ${p.period}` : ''}</span>
                  <span className="tag tag-main">{p.kind}</span>
                </span>
                <span className="card-title">{p.name}</span>
                <span className="card-summary">{p.summary}</span>
                <span className="card-stack">{p.stack.slice(0, 4).join(' · ')}</span>
              </a>
            ))}
          </div>

          {/* 인쇄(PDF)에서는 모달 대신 모든 프로젝트 상세를 펼쳐서 출력한다 */}
          <div className="print-only">
            {[...featured, ...others].map((p) => (
              <article key={p.id} className="print-project">
                <ProjectDetail project={p} headingLevel="h3" />
              </article>
            ))}
          </div>
        </section>

        <section id="education">
          <h2 className="section-title">학력</h2>
          <ul className="activities">
            {r.education.map((e) => (
              <li key={e.school}>
                <span className="meta">{e.period}</span>
                <div>
                  <h3>{e.school}</h3>
                  <p>{e.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="certificates">
          <h2 className="section-title">자격증</h2>
          <ul className="activities">
            {r.certificates.map((c) => (
              <li key={c.name}>
                <span className="meta">{c.period}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.org}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="activities">
          <h2 className="section-title">교육 · 활동</h2>
          <ul className="activities">
            {r.activities.map((a) => (
              <li key={a.org}>
                <span className="meta">{a.period}</span>
                <div>
                  <h3>{a.org} <span className="tag">{a.kind}</span></h3>
                  <p>{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <ProjectModal project={project} onClose={close} />
      <ChatWidget />
    </div>
  );
}
