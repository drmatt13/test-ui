import {
  Settings,
  Bot,
  Clock,
  Target,
  SquareCheckBig,
  Folder,
  FileText,
  PlusIcon,
} from "lucide-react";

import type { CaseContext, WorkSpace } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
  setCaseContext: (context: CaseContext) => void;
  workSpace: WorkSpace;
  setWorkSpace: (workspace: WorkSpace) => void;
  setUserId: (userId: string | undefined) => void;
  resetCaseContext: () => void;
}

const Left = ({
  workSpace,
  setWorkSpace,
  setUserId,
  caseContext,
  setCaseContext,
  resetCaseContext,
}: Props) => {
  return (
    <>
      <div className="flex h-screen max-h-screen flex-col overflow-hidden py-2 border-r border-neutral-700 gap-3 bg-neutral-900">
        <div className="h-14 flex items-center w-full justify-between gap-2 pl-2 pr-4">
          <div className="flex gap-2 items-center">
            <div className="flex justify-center items-center w-10 h-10 rounded-full bg-white/15">
              MS
            </div>
            <p className="text-sm truncate">Mathew Sweeney</p>
          </div>
          <div
            className="p-1.5 hover:bg-white/15 rounded-lg cursor-pointer"
            onClick={() => {
              setUserId(undefined);
              resetCaseContext();
            }}
          >
            <Settings className="w-5 h-5 text-white/80" />
          </div>
        </div>
        <div className="rounded-lg px-2 py-2.5 mx-2 text-xs bg-white/15 text-white/60">
          Search
        </div>
        <div className="flex min-h-0 flex-1 flex-col px-2 gap-3">
          <div className="overflow-y-auto flex flex-col gap-2">
            <div>Recent Cases</div>
            <div className="flex flex-col text-sm text-white/80 gap-0.5">
              <div className="p-2 rounded-lg bg-sky-500/60 cursor-pointer">
                Case 1
              </div>
              <div className="p-2 rounded-lg hover:bg-white/15 cursor-pointer">
                Case 2
              </div>
              <div className="p-2 rounded-lg hover:bg-white/15 cursor-pointer">
                Case 3
              </div>
              <div className="p-2 ml-1 rounded-lg hover:bg-white/15 cursor-pointer flex items-center gap-1.5 text-xs text-white/60">
                <PlusIcon className="w-4 h-4" />
                <div>New Case</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div>WorkSpace</div>
            <div className="flex flex-col gap-0.5 text-sm text-white/80">
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Agent Config"
                    ? "bg-sky-500/60"
                    : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Agent Config")}
              >
                <Bot className="w-4 h-4" />
                <div>Agent Config</div>
              </div>
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Case Summary"
                    ? "bg-sky-500/60"
                    : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Case Summary")}
              >
                <FileText className="w-4 h-4" />
                <div>Case Summary</div>
              </div>
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Timeline"
                    ? "bg-sky-500/60"
                    : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Timeline")}
              >
                <Clock className="w-4 h-4" />
                <div>Timeline</div>
              </div>
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Objectives"
                    ? "bg-sky-500/60"
                    : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Objectives")}
              >
                <Target className="w-4 h-4" />
                <div>Objectives</div>
              </div>
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Tasks" ? "bg-sky-500/60" : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Tasks")}
              >
                <SquareCheckBig className="w-4 h-4" />
                <div>Tasks</div>
              </div>
              <div
                className={`p-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  workSpace === "Documents"
                    ? "bg-sky-500/60"
                    : "hover:bg-white/15"
                }`}
                onClick={() => setWorkSpace("Documents")}
              >
                <Folder className="w-4 h-4" />
                <div>Documents</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Left;
