import { createFileRoute } from "@tanstack/react-router";

import { useEffect, useState, useCallback } from "react";

import Left from "@/components/Left";
import Center from "@/components/Center";
import Right from "@/components/Right";

import LoadingSpinner from "@/components/LoadingSpinner";

import type { WorkSpace, CaseContext } from "@/types/CaseContext";
import type { CaseSessions } from "@/types/AgentChat";

export const Route = createFileRoute("/")({ component: App });

const seedTimestamp = Date.now();

const testConversations: CaseSessions = {
  "case-1": {
    "conversation-1": {
      id: "8uw39r8uw3ru98",
      title: "Summary of Q2 project status",
      lastUpdatedTimestamp: seedTimestamp,
      messages: [
        {
          timestamp: seedTimestamp + 1,
          sender: "user",
          content: `hello`,
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 2,
          sender: "agent",
          content: "The project is on track and progressing as planned.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 3,
          sender: "user",
          content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero, cursus ante dapibus diam sed nisi. Nulla quis sem at nibh elementum imperdiet.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 4,
          sender: "agent",
          content:
            "Duis sagittis ipsum et augue congue, vel finibus nibh commodo. Mauris massa, vestibulum lacinia arcu eget, viverra luctus mauris. Curabitur sodales ligula in libero, sed dignissim metus fermentum vitae. Proin ut ligula vel nunc egestas porttitor.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 5,
          sender: "user",
          content:
            "Suspendisse potenti, sed dignissim lacinia nunc. Curabitur tortor, pellentesque nibh aenean quam. In scelerisque sem at dolor, maecenas mattis sed convallis tristique. Pellentesque nibh, aenean quam in scelerisque sem.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 6,
          sender: "agent",
          content:
            "Fusce nec tellus sed augue semper porta. Mauris massa, vestibulum lacinia arcu eget, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 7,
          sender: "user",
          content:
            "Praesent mauris, fusce nec tellus sed augue semper porta. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Etiam porta sem malesuada magna mollis euismod, donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.",
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 8,
          sender: "agent",
          content: `# Investigation Summary

Here is a **battle-test** markdown payload with mixed formatting and spacing.

## Quick Notes

- Root cause looks tied to \'message rendering\' styles.
- Long lines should wrap, but code blocks should scroll horizontally.
- Use this sample to validate headings, lists, and code in one pass.

### Checklist

- [x] Markdown parser wired
- [x] User bubble style isolated
- [ ] Agent rendering polished

> This is a blockquote to verify margin, italic, and contrast behavior in your theme.

Inline code example: \'const mode = "agent";\'

\`\`\`ts
type Message = {
  sender: "user" | "agent";
  content: string;
};

const preview = (m: Message) => {
  return m.sender === "agent"
    ? "render markdown"
    : "render plain text";
};
\`\`\`

| Field | Expected | Actual |
| --- | --- | --- |
| Heading scale | Visible hierarchy | TBD |
| Bullet spacing | Clean vertical rhythm | TBD |
| Code block overflow | Scroll, no layout break | TBD |

1. Send test payload
2. Confirm visual output
3. Fix edge cases
4. Repeat
`,
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 9,
          sender: "user",
          content:
            "Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis. Vestibulum id ligula porta felis euismod semper, maecenas faucibus mollis interdum. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Nullam quis risus eget urna mollis ornare vel eu leo.",
          selection: [],
          flags: [],
        },
      ],
    },
    "conversation-2": {
      id: "conversation-2",
      title: "Conversation 2 - project timeline",
      lastUpdatedTimestamp: seedTimestamp,
      messages: [
        {
          timestamp: seedTimestamp + 1,
          sender: "user",
          content: `When is the project deadline?`,
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 2,
          sender: "agent",
          content: "The project deadline is September 30th, 2024.",
          selection: [],
          flags: [],
        },
      ],
    },
  },
  "case-2": {
    "conversation-2": {
      id: "conversation-2",
      title: "Conversation 2 - project timeline",
      lastUpdatedTimestamp: seedTimestamp,
      messages: [
        {
          timestamp: seedTimestamp + 1,
          sender: "user",
          content: `When is the project deadline?`,
          selection: [],
          flags: [],
        },
        {
          timestamp: seedTimestamp + 2,
          sender: "agent",
          content: "The project deadline is September 30th, 2024.",
          selection: [],
          flags: [],
        },
      ],
    },
  },
};

function App() {
  const [userId, setUserId] = useState<undefined | string>("1");
  const [userIdInput, setUserIdInput] = useState("1");
  const [caseId, setCaseId] = useState<undefined | string>(undefined);
  const [caseSessions, setCaseSessions] =
    useState<CaseSessions>(testConversations);

  // void caseId;
  // void setCaseId;
  // void caseSessions;
  // void setCaseSessions;

  const [caseContext, setCaseContext] = useState<CaseContext>({
    agentConfig: "",
    caseSummary: "",
    timeline: {},
    objectives: {},
    tasks: {},
    documents: {},
  });
  const [workSpace, setWorkSpace] = useState<WorkSpace>("Agent Config");
  // perhaps a custom hook for loading later?
  const [loadingCaseContext, setLoadingCaseContext] = useState(true);

  // TESTING: Temporary user ID input for backend testing without auth
  const handleUserIdSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextUserId = userIdInput.trim();
    if (!nextUserId) {
      return;
    }
    setUserId(nextUserId);
  };

  // callback to reset case context
  const resetCaseContext = useCallback(() => {
    setCaseContext({
      agentConfig: "",
      caseSummary: "",
      timeline: {},
      objectives: {},
      tasks: {},
      documents: {},
    });
  }, [setCaseContext]);

  // when userId changes, load case context for that user
  useEffect(() => {
    if (!userId) {
      return;
    }

    setLoadingCaseContext(false);
  }, [userId]);

  return (
    <>
      <div className="flex h-screen">
        {loadingCaseContext ? (
          <div className="flex flex-1 items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : userId ? (
          <>
            <div className="w-56 max-h-full">
              <Left
                caseContext={caseContext}
                setCaseContext={setCaseContext}
                workSpace={workSpace}
                setWorkSpace={setWorkSpace}
                setUserId={setUserId}
                resetCaseContext={resetCaseContext}
              />
            </div>
            <div className="flex-1">
              <Center caseContext={caseContext} workSpace={workSpace} />
            </div>
            <div className="w-96 h-full">
              <Right
                caseSessions={caseSessions}
                setCaseSessions={setCaseSessions}
              />
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6">
            <form
              className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              onSubmit={handleUserIdSubmit}
            >
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Enter user ID
                </h1>
                <p className="text-sm text-gray-600">
                  Temporary prototype access for backend testing.
                </p>
              </div>

              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                User ID
                <input
                  autoFocus
                  className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-500"
                  onChange={(event) => setUserIdInput(event.target.value)}
                  placeholder="Enter any user ID"
                  type="text"
                  value={userIdInput}
                />
              </label>

              <button
                className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
                type="submit"
              >
                Continue
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
