import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function PageHeading({ title }: { title: string }) {
  return (
    <div className="page-heading">
      <Link to="/" aria-label="返回首页" title="返回首页">
        <ChevronLeft size={18} />
      </Link>
      <h1>{title}</h1>
    </div>
  );
}
