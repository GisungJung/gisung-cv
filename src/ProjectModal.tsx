import { useEffect, useRef } from 'react';
import type { Project } from './data/resume';
import ProjectDetail from './ProjectDetail';

interface Props {
  project: Project | null;
  onClose: () => void;
}

/** 네이티브 <dialog>를 쓴다: ESC 닫기, 포커스 가두기, 배경 비활성화를 브라우저가 처리한다. */
export default function ProjectModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      // 닫기 버튼에 포커스 테두리가 먼저 보이지 않도록 창 자체에 포커스를 둔다
      dialog.focus();
    }
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="modal no-print"
      tabIndex={-1}
      aria-labelledby="modal-title"
      onClose={() => project && onClose()}
      onClick={(e) => {
        // 배경(dialog 자신)을 눌렀을 때만 닫는다
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <div className="modal-body">
          <button type="button" className="modal-close" aria-label="닫기" onClick={onClose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
          <ProjectDetail project={project} headingLevel="h2" headingId="modal-title" />
        </div>
      )}
    </dialog>
  );
}
