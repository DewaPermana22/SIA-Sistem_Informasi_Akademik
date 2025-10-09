"use client";

import { useRouter as useNextRouter } from "next/navigation";
import NProgress from "nprogress";
import { useCallback } from "react";

NProgress.configure({
  showSpinner: false,
  trickleSpeed: 200,
  minimum: 0.08,
  easing: "ease",
  speed: 200,
});

export const useNavigationWithProgress = () => {
  const router = useNextRouter();

  const push = useCallback(
    (href: string, options?: any) => {
      NProgress.start();
      router.push(href, options);
    },
    [router]
  );

  const replace = useCallback(
    (href: string, options?: any) => {
      NProgress.start();
      router.replace(href, options);
    },
    [router]
  );

  const back = useCallback(() => {
    NProgress.start();
    router.back();
  }, [router]);

  const forward = useCallback(() => {
    NProgress.start();
    router.forward();
  }, [router]);

  return {
    push,
    replace,
    back,
    forward,
    refresh: router.refresh,
    prefetch: router.prefetch,
  };
};
