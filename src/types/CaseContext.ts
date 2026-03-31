export type WorkSpace =
  | "Agent Config"
  | "Case Summary"
  | "Timeline"
  | "Objectives"
  | "Tasks"
  | "Documents";

export interface CaseContext {
  agentConfig: String;
  caseSummary: String;
  timeline: {};
  objectives: {};
  tasks: {};
  documents: {
    [fileName: string]: String;
  };
}
