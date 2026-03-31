import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const Timeline = ({ caseContext }: Props) => {
  void caseContext;

  return <div>Timeline</div>;
};

export default Timeline;
