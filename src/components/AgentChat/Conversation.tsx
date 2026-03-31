import { useEffect, useRef } from "react";

import Message from "./Message";

import type { CaseSessions } from "@/types/AgentChat";

interface Props {
  caseSessions: CaseSessions;
  currentCase: string;
  currentConversation: string;
}

const Conversation = ({
  caseSessions,
  currentCase,
  currentConversation,
}: Props) => {
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    // scroll to bottom when new message is added
    scrollToBottom();
  }, [caseSessions]);

  return (
    <>
      <div
        ref={messagesContainerRef}
        className="flex-1 pt-2 px-3 flex flex-col gap-2.5 overflow-y-auto text-sm"
      >
        {caseSessions[currentCase]?.[currentConversation]?.messages.map(
          (message, index) => (
            <Message
              key={`${currentConversation}-${index}`}
              message={message}
            />
          ),
        )}
      </div>
    </>
  );
};

export default Conversation;
