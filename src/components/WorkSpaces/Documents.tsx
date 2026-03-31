import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const Documents = ({ caseContext }: Props) => {
  void caseContext;

  return <div>Documents</div>;
};

export default Documents;
