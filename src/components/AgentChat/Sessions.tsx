// import React from "react";

import type { CaseSessions } from "@/types/AgentChat";

interface Props {
  currentCase: string;
  caseSessions: CaseSessions;
  setCurrentConversation: (conversationId: string) => void;
}

const formatRelativeTimestamp = (timestamp: number) => {
  const elapsedMs = Math.max(0, Date.now() - timestamp);

  const minuteMs = 60 * 1000;
  const hourMs = 60 * minuteMs;
  const dayMs = 24 * hourMs;
  const weekMs = 7 * dayMs;
  const monthMs = 30 * dayMs;
  const yearMs = 365 * dayMs;

  if (elapsedMs < hourMs) {
    const minutes = Math.max(1, Math.floor(elapsedMs / minuteMs));
    return minutes === 1 ? "1 min" : `${minutes} mins`;
  }

  if (elapsedMs < dayMs) {
    const hours = Math.floor(elapsedMs / hourMs);
    return hours === 1 ? "1 hr" : `${hours} hrs`;
  }

  if (elapsedMs < monthMs) {
    const weeks = Math.floor(elapsedMs / weekMs);
    return weeks === 1 ? "1 wk" : `${weeks} wks`;
  }

  if (elapsedMs < yearMs) {
    const months = Math.floor(elapsedMs / monthMs);
    return months === 1 ? "1 mo" : `${months} mos`;
  }

  const years = Math.floor(elapsedMs / yearMs);
  return years === 1 ? "1 yr" : `${years} yrs`;
};

const Sessions = ({
  currentCase,
  caseSessions,
  setCurrentConversation,
}: Props) => {
  return (
    <>
      <div className="flex-1 p-2">
        {caseSessions[currentCase] ? (
          Object.entries(caseSessions[currentCase])
            .sort(
              ([, firstConversation], [, secondConversation]) =>
                secondConversation.lastUpdatedTimestamp -
                firstConversation.lastUpdatedTimestamp,
            )
            .map(([conversationId, conversation]) => (
              <div
                key={conversationId}
                className="p-2 border border-white/25 rounded-lg mb-2 cursor-pointer hover:bg-white/10 flex justify-between items-center"
                onClick={() => setCurrentConversation(conversationId)}
              >
                <div className="text-sm">{conversation.title}</div>
                <div className="text-sm text-white/80">
                  {formatRelativeTimestamp(conversation.lastUpdatedTimestamp)}
                </div>
              </div>
            ))
        ) : (
          <div className="text-white/80">No sessions yet</div>
        )}
      </div>
    </>
  );
};

export default Sessions;
