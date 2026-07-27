"use client";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbLink,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "../ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Fragment } from "react";

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function BreadcrumbText() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter((seg) => seg);

  return (
    <div className="flex items-center gap-2 mb-4">
      <SidebarTrigger /> |
      <Breadcrumb>
        <BreadcrumbList>
          {segments.map((seg, index) => {
            const href = "/" + segments.slice(0, index + 1).join("/");
            const label = capitalize(seg.replaceAll("-", " "));
            const isLast = index === segments.length - 1;

            return (
              // BreadcrumbList is an <ol>, so only <li> children are valid —
              // no wrapper element around the item and its separator.
              <Fragment key={href}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={href}>{label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
