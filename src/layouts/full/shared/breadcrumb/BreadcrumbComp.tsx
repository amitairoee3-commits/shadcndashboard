import { Card } from "@/components/ui/card";
import { Link } from "react-router";


interface BreadcrumbItem {
  to?: string;
  title: string;
}

interface BreadCrumbType {
  subtitle?: string;
  items?: BreadcrumbItem[];
  title: string;
}

const BreadcrumbComp = ({ title }: BreadCrumbType) => {
  return (
    <>
      <Card
        className={`py-5 px-6 bg-background  overflow-hidden rounded-xl border`}
      >
        <div className="flex items-center justify-between gap-6 relative">
          <h1 className="font-semibold text-xl text-foreground">{title}</h1>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center whitespace-nowrap">
              <li className="flex items-center">
                <Link className="text-foreground text-sm leading-none" to="/">
                  Home
                </Link>
              </li>
              <li className="mx-2" aria-hidden="true">
                <div className="p-0.5 text-foreground">/</div>
              </li>
              <li
                className="flex items-center text-sm text-foreground leading-none opacity-80"
                aria-current="page"
              >
                {title}
              </li>
            </ol>
          </nav>
        </div>
      </Card>
    </>
  );
};

export default BreadcrumbComp;
