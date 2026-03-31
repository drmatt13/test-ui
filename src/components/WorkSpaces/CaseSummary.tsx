import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const CaseSummary = ({ caseContext }: Props) => {
  void caseContext;

  return <div>CaseSummary</div>;
};

export default CaseSummary;
