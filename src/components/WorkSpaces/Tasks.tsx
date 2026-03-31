import type { CaseContext } from "@/types/CaseContext";

interface Props {
  caseContext: CaseContext;
}

const Tasks = ({ caseContext }: Props) => {
  void caseContext;

  return <div>Tasks</div>;
};

export default Tasks;
