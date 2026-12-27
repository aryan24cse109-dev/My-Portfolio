"use client";

import Link, { useLinkStatus } from "next/link";
import { ArrowRight } from "lucide-react";
import type { Ref } from "react";
import type { Department } from "@/lib/routes";

function LinkArrow() {
  const { pending } = useLinkStatus();

  return <span className="cin-next-arrow" data-link-pending={pending || undefined}>
    <ArrowRight size={17} aria-hidden="true" />
    {pending && <span className="sr-only" role="status">Opening department…</span>}
  </span>;
}

export function DepartmentLink({ department, ref, className }: {
  department: Department;
  ref?: Ref<HTMLAnchorElement>;
  className?: string;
}) {
  return <Link ref={ref} className={className ? `cin-next ${className}` : "cin-next"}
    href={department.href} prefetch aria-label={`Next department: ${department.label}`}>
    {department.short} <LinkArrow />
  </Link>;
}
