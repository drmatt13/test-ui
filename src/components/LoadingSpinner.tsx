import { LoaderCircle } from "lucide-react";

const LoadingSpinner = () => {
  return (
    <div className="animate-spin p-2">
      <LoaderCircle className="h-5 w-5" />
    </div>
  );
};

export default LoadingSpinner;
