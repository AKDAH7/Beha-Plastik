"use client";

import { ChevronDown, Menu } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

type FlatLink = { href: string; label: string };
type NavLink = FlatLink | { label: string; children: readonly FlatLink[] };

// Renders the same nav links as the desktop <nav> in header.tsx, but inside
// a slide-out panel — the desktop links are `hidden md:flex`, so without
// this there would be no way to navigate the site below the md breakpoint.
// Groups (e.g. "Kurumsal") render as a native <details> disclosure so their
// children are reachable without extra client state.
export function MobileNav({ links }: { links: readonly NavLink[] }) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden" />
        }
      >
        <Menu className="size-5" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Beha Plastik</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {links.map((link) =>
            "children" in link ? (
              <details key={link.label} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-3 text-base font-medium text-foreground hover:bg-muted">
                  {link.label}
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="flex flex-col gap-1 pl-4">
                  {link.children.map((child) => (
                    <SheetClose
                      key={child.href}
                      render={
                        <Link
                          href={child.href}
                          className="rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                        />
                      }
                    >
                      {child.label}
                    </SheetClose>
                  ))}
                </div>
              </details>
            ) : (
              <SheetClose
                key={link.href}
                render={
                  <Link
                    href={link.href}
                    className="rounded-md px-2 py-3 text-base font-medium text-foreground hover:bg-muted"
                  />
                }
              >
                {link.label}
              </SheetClose>
            )
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
