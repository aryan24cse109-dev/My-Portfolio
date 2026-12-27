import type { Metadata } from "next";
import { site } from "@/data/site";
import { departments, type DepartmentId } from "@/lib/routes";

export function pageMetadata(path: string, title: string, description: string, image = "/images/og/default-og.png"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", locale: "en_IN", siteName: site.systemName,
      url: path, title, description, images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function departmentMetadata(id: DepartmentId, description: string) {
  const department = departments.find((item) => item.id === id)!;
  return pageMetadata(department.href, department.label, description,
    id === "missions" ? "/images/og/projects-og.png" : undefined);
}
