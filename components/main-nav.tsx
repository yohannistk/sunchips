"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { getRedirectUrl } from "@/actions/redirect";
import { Button } from "./ui/button";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const handleRedirect = async () => {
    try {
      const targetUrl = await getRedirectUrl();
      window.open(targetUrl, "_blank");
    } catch (error) {
      console.error("Failed to redirect:", error);
    } finally {
    }
  };
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        href="/"
        className="text-sm font-medium transition-colors hover:text-primary"
      >
        Dashboard
      </Link>
      <Link
        href="/performance"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Performance
      </Link>
      <Link
        href="/foil"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Foil
      </Link>
      <Link
        href="/downtime"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Downtime
      </Link>

      <Button
        onClick={handleRedirect}
        variant={"link"}
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Data Entry
      </Button>
    </nav>
  );
}
