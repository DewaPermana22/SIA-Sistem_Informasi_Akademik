"use client";

import type { ThemeProviderProps } from "next-themes";
import { store, persistor } from '@/libs/store';
import * as React from "react";
import { HeroUIProvider } from "@heroui/system";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useRouter } from 'nextjs-toploader';
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ToastProvider } from "@heroui/toast";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";
import { useRouter } from "next/navigation";

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

const queryClient = new QueryClient();

declare module "@react-types/shared" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

export function Providers({ children, themeProps }: ProvidersProps) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <ToastProvider toastProps={{
        variant: "solid",
        classNames: {
          title: "font-semibold text-sm md:text-base text-white",
          content: "text-sm md:text-base text-white",
          description: "text-white",
        }
      }} placement="top-center" />
      <NextThemesProvider {...themeProps}>
        <QueryClientProvider client={queryClient}>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              {children}
            </PersistGate>
          </Provider>
        </QueryClientProvider>
      </NextThemesProvider>
    </HeroUIProvider>
  );
}
