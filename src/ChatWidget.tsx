import { useEffect, useRef, useState, type FormEvent } from 'react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

type Status = 'idle' | 'pending' | 'error';

const API_URL = import.meta.env.VITE_CHAT_API_URL;
/** 주소가 없는 배포본에서 가짜 답변이 방문자에게 보이지 않도록, 가짜 답변은 개발 서버에서만 쓴다. */
const ENABLED = Boolean(API_URL) || import.meta.env.DEV;

const MAX_LENGTH = 300;
/** 홀수로 둔다: 대화는 항상 사용자 질문으로 끝나므로, 홀수 개를 자르면 사용자 질문으로 시작한다. */
const HISTORY_LIMIT = 9;
const TIMEOUT_MS = 30_000;
/** 저장되는 질문·답변을 한 방문 단위로 묶는 값. 새로고침하면 바뀌고, 방문자를 식별하지는 않는다. */
const SESSION_ID = crypto.randomUUID();

const SUGGESTIONS = [
  '어떤 프로젝트를 주로 했나요?',
  '주력 기술 스택이 뭔가요?',
  '가장 어려웠던 문제와 해결 방법은?',
  '지금은 어떤 일을 하고 있나요?',
];

/** 요청: { sessionId, messages: [{ role, content }] } → 응답: { reply: string } */
async function requestReply(history: ChatMessage[]): Promise<string> {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return '개발용 가짜 답변입니다. VITE_CHAT_API_URL에 Lambda 함수 URL을 넣으면 실제 답변으로 바뀝니다.';
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId: SESSION_ID, messages: history.slice(-HISTORY_LIMIT) }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as { reply?: unknown };
  if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('빈 응답');
  return data.reply.trim();
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5Z" />
    </svg>
  );
}

function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [draft, setDraft] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // 모바일에서 스크롤을 내리면 버튼을 아이콘만 남게 줄인다 (줄이는 처리는 CSS가 화면 폭을 보고 한다)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 열면 패널로, 닫으면 다시 버튼으로 포커스를 옮긴다
  useEffect(() => {
    if (open) panelRef.current?.focus();
    else if (wasOpen.current) fabRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, status, open]);

  const run = async (history: ChatMessage[]) => {
    setMessages(history);
    setStatus('pending');
    try {
      const reply = await requestReply(history);
      setMessages([...history, { role: 'assistant', content: reply }]);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  const ask = (text: string) => {
    const question = text.trim().slice(0, MAX_LENGTH);
    if (!question || status === 'pending') return;
    // 실패한 질문 뒤에 새 질문을 하면, 답을 못 받은 앞 질문은 버린다
    const base = status === 'error' ? messages.slice(0, -1) : messages;
    setDraft('');
    void run([...base, { role: 'user', content: question }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  if (!open) {
    return (
      <button
        ref={fabRef}
        type="button"
        className={scrolled ? 'chat-fab chat-fab-compact no-print' : 'chat-fab no-print'}
        aria-label="이력서에 대해 AI에게 질문하기"
        onClick={() => setOpen(true)}
      >
        <ChatIcon />
        <span className="chat-fab-label">이력서에 대해 질문하기</span>
      </button>
    );
  }

  return (
    <div
      ref={panelRef}
      className="chat-panel no-print"
      role="dialog"
      aria-labelledby="chat-title"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <header className="chat-head">
        <div>
          <h2 id="chat-title">이력서 Q&amp;A</h2>
          <p>AI가 이력서 내용을 바탕으로 답합니다. 틀릴 수 있으며, 질문과 답변은 품질 개선을 위해 저장됩니다.</p>
        </div>
        <button type="button" className="chat-close" aria-label="닫기" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </header>

      <div ref={logRef} className="chat-log" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>경력, 프로젝트, 기술에 대해 궁금한 점을 물어보세요.</p>
            <ul className="chat-suggestions">
              {SUGGESTIONS.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => ask(q)}>{q}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`chat-msg chat-msg-${m.role}`}>
            <span className="sr-only">{m.role === 'user' ? '질문: ' : '답변: '}</span>
            {m.content}
          </p>
        ))}
        {status === 'pending' && (
          <p className="chat-msg chat-msg-assistant chat-typing">
            <span className="sr-only">답변을 작성하고 있습니다</span>
            <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
          </p>
        )}
        {status === 'error' && (
          <div className="chat-error" role="alert">
            <p>답변을 받지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
            <button type="button" onClick={() => void run(messages)}>다시 시도</button>
          </div>
        )}
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={MAX_LENGTH}
          placeholder="질문을 입력하세요"
          aria-label="질문"
          autoComplete="off"
          enterKeyHint="send"
        />
        <button type="submit" aria-label="보내기" disabled={!draft.trim() || status === 'pending'}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}

export default function ChatWidget() {
  return ENABLED ? <Chat /> : null;
}
