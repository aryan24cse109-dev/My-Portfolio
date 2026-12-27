import type { ReactNode } from "react";
import { DepartmentLink } from "./department-link";
import { departments, type DepartmentId } from "@/lib/routes";

export function ResponsivePageContainer({ department, children }: { department: DepartmentId; children: ReactNode }) {
  const index = departments.findIndex(({ id }) => id === department);
  const next = departments[(index + 1) % departments.length];
  return <div className={"cin-page cin-" + department}>
    <header className="cin-heading">
      <h1>{department === "comms" ? "COMMS — SECURE COMMUNICATIONS" : department.toUpperCase()}</h1>
    </header>
    <div className="cin-body">{children}</div>
    <nav className="cin-navigation" aria-label="Next department">
      <DepartmentLink department={next} />
    </nav>
  </div>;
}
