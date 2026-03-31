import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const AgentConfig = ({ caseContext }: Props) => {
  void caseContext;

  return <div>AgentConfig</div>;
};

export default AgentConfig;
