"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface NavigationContextValue {
  pathname: string;
  searchParams: URLSearchParams;
  hash: string;
  navigate: (href: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

const ROUTE_TITLES: Record<string, string> = {
  "/": "Juan Transport Services | Car & Van Rental with Professional Driver",
  "/fleet": "Our Fleet | Juan Transport Services",
  "/services": "Our Services | Juan Transport Services",
  "/about": "About Us | Juan Transport Services",
  "/book": "Book Now & Request a Quote | Juan Transport Services",
  "/inquire": "Book Now & Request a Quote | Juan Transport Services",
  "/contact": "Contact Us | Juan Transport Services",
};

function parseHref(href: string): {
  pathname: string;
  search: string;
  hash: string;
} {
  const hashIdx = href.indexOf("#");
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const withoutHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;

  const qIdx = withoutHash.indexOf("?");
  const search = qIdx >= 0 ? withoutHash.slice(qIdx) : "";
  const rawPath = qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash;
  const pathname = rawPath || "/";

  return { pathname, search, hash };
}

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const nextPathname = usePathname() || "/";
  const nextSearchParams = useSearchParams();
  const nextSearchStr = nextSearchParams ? nextSearchParams.toString() : "";

  const [overrideUrl, setOverrideUrl] = useState<string | null>(null);

  const parsedOverride = overrideUrl ? parseHref(overrideUrl) : null;
  const pathname = parsedOverride ? parsedOverride.pathname : nextPathname;
  const searchStr = parsedOverride
    ? parsedOverride.search.replace(/^\?/, "")
    : nextSearchStr;
  const hash = parsedOverride ? parsedOverride.hash : "";

  const searchParams = new URLSearchParams(searchStr);

  useEffect(() => {
    const handlePopState = () => {
      const next =
        window.location.pathname +
        window.location.search +
        window.location.hash;
      setOverrideUrl(next);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const nextTitle = ROUTE_TITLES[pathname];
    if (nextTitle) {
      document.title = nextTitle;
    }
  }, [pathname]);

  const navigate = (href: string) => {
    if (
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      window.location.href = href;
      return;
    }

    const currentFull =
      window.location.pathname +
      window.location.search +
      window.location.hash;

    const normalizedHref = href.startsWith("#")
      ? `${window.location.pathname}${window.location.search}${href}`
      : href;

    if (normalizedHref !== currentFull) {
      window.history.pushState(null, "", normalizedHref);
    }

    setOverrideUrl(normalizedHref);

    const { hash: targetHash } = parseHref(normalizedHref);
    if (targetHash) {
      const id = targetHash.slice(1);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <NavigationContext.Provider
      value={{ pathname, searchParams, hash, navigate }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useAppNavigation must be used within NavigationProvider");
  }
  return ctx;
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export function AppLink({ href, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useAppNavigation();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === "_blank"
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
