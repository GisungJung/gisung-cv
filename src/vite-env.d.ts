/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 챗봇 Lambda 함수 URL. 비어 있으면 개발 서버에서는 가짜 답변을 쓰고, 배포본에서는 챗봇을 숨긴다. */
  readonly VITE_CHAT_API_URL?: string;
}
