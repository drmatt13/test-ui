import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

import type { AgentConversation } from "@/types/AgentChat";

interface Props {
  message: AgentConversation["messages"][number];
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="mb-2 text-xl font-semibold leading-tight">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-2 text-lg font-semibold leading-tight">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 text-base font-semibold">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mb-2 last:mb-0 text-white/80">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-2 list-disc pl-5 text-white/80">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-2 list-decimal pl-5 text-white/80">{children}</ol>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  pre: ({ children }) => (
    <pre className="mb-2 max-w-full overflow-x-auto rounded-md bg-white/10 p-2">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded bg-white/10 px-1 py-0.5">{children}</code>
  ),
};

const Message = ({ message }: Props) => {
  const isUser = message.sender === "user";

  if (isUser) {
    return (
      <div className="w-full min-w-0 flex justify-end pl-6">
        <p className="max-w-full overflow-x-auto whitespace-pre-wrap rounded-lg bg-white/15 py-2 px-3 wrap-break-word">
          {message.content}
        </p>
      </div>
    );
  }

  // For assistant messages, render markdown content with explicit styling.
  return (
    <div className="w-full min-w-0 text-white/90 wrap-break-word">
      <ReactMarkdown components={markdownComponents}>
        {message.content}
      </ReactMarkdown>
    </div>
  );
};

export default Message;
