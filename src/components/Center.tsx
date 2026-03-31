// import React from "react";

import AgentConfig from "@/components/WorkSpaces/AgentConfig";
import CaseSummary from "@/components/WorkSpaces/CaseSummary";
import Documents from "@/components/WorkSpaces/Documents";
import Objectives from "@/components/WorkSpaces/Objectives";
import Tasks from "@/components/WorkSpaces/Tasks";
import Timeline from "@/components/WorkSpaces/Timeline";

import type { WorkSpace, CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
  workSpace: WorkSpace;
}

const Center = ({ caseContext, workSpace }: Props) => {
  return (
    <>
      <div className="flex flex-col h-full bg-neutral-950">
        <div className="h-16 p-2 border-b border-neutral-700 bg-neutral-900">
          nav
        </div>
        <div className="flex-1 px-4 pt-4 pb-3">
          <div className="w-full h-full rounded-lg border border-neutral-700 p-4 bg-neutral-900">
            {workSpace === "Agent Config" && (
              <AgentConfig caseContext={caseContext} />
            )}
            {workSpace === "Case Summary" && (
              <CaseSummary caseContext={caseContext} />
            )}
            {workSpace === "Timeline" && <Timeline caseContext={caseContext} />}
            {workSpace === "Objectives" && (
              <Objectives caseContext={caseContext} />
            )}
            {workSpace === "Tasks" && <Tasks caseContext={caseContext} />}
            {workSpace === "Documents" && (
              <Documents caseContext={caseContext} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Center;
