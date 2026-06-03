import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware drop-in replacements for next/link, next/navigation, etc.
// Using these preserves the active locale when navigating.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
