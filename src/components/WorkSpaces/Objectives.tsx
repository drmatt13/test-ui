import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const Objectives = ({ caseContext }: Props) => {
  void caseContext;

  return <div>Objectives</div>;
};

export default Objectives;
