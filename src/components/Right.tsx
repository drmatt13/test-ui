import { useState } from "react";

import { ArrowLeft } from "lucide-react";
import PromptInput from "@/components/AgentChat/PromptInput";
import Conversation from "@/components/AgentChat/Conversation";
import Sessions from "@/components/AgentChat/Sessions";

import type { CaseSessions } from "@/types/AgentChat";

// import { Settings } from "lucide-react";

interface Props {
  caseSessions: CaseSessions;
  setCaseSessions: (conversations: CaseSessions) => void;
}

const currentCase = "case-1";

const Right = ({ caseSessions, setCaseSessions }: Props) => {
  const [currentConversation, setCurrentConversation] = useState<
    string | undefined
  >(undefined);

  return (
    <div className="border-l border-neutral-700 h-full flex flex-col pb-1 bg-neutral-900">
      <div className="border-b border-neutral-700 px-2 py-1.5 flex items-center gap-2 text-sm">
        {currentConversation ? (
          <>
            <div
              onClick={() => {
                setCurrentConversation(undefined);
              }}
              className="hover:bg-white/15 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-white/80" />
            </div>
            <div className="text-white/80">
              {caseSessions[currentCase]?.[currentConversation]?.title}
            </div>
          </>
        ) : (
          <div className="text-white/80">Sessions</div>
        )}
      </div>
      <>
        {currentConversation ? (
          <Conversation
            caseSessions={caseSessions}
            currentCase={currentCase}
            currentConversation={currentConversation}
          />
        ) : (
          <Sessions
            currentCase={currentCase}
            setCurrentConversation={setCurrentConversation}
            caseSessions={caseSessions}
          />
        )}
        <PromptInput
          caseSessions={caseSessions}
          setCaseSessions={setCaseSessions}
          currentCase={currentCase}
          currentConversation={currentConversation}
        />
      </>
    </div>
  );
};

export default Right;
