"use client";

import { Button } from "@heroui/button";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      {/* Background Gradient Effects - sama dengan not-found */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/30 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute top-1/2 -right-32 w-64 h-64 bg-gradient-to-bl from-blue-400/25 to-indigo-500/15 rounded-full blur-2xl animate-bounce"
          style={{ animationDuration: "3s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-48 h-48 bg-gradient-to-tr from-purple-400/20 to-pink-400/15 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/4 left-1/3 w-2 h-2 bg-indigo-400/60 rounded-full blur-sm animate-bounce"
          style={{ animationDelay: "0.5s", animationDuration: "2s" }}
        ></div>
        <div
          className="absolute top-3/4 right-1/4 w-3 h-3 bg-purple-400/50 rounded-full blur-sm animate-bounce"
          style={{ animationDelay: "1.5s", animationDuration: "2.5s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-blue-400/70 rounded-full blur-sm animate-bounce"
          style={{ animationDelay: "2s", animationDuration: "3s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div
        style={{ minHeight: "calc(100vh - 100px)" }}
        className="relative z-10 flex flex-col justify-center items-center container mx-auto"
      >
        <object className="w-xs" data="/svg/error.svg" type=""></object>

        <div className="flex flex-col justify-center items-center space-y-4 mt-6">
          <h1 className="text-2xl lg:text-4xl font-author font-bold text-transparent bg-clip-text linear-purple">
            Oops!, Terjadi Kesalahan
          </h1>

          <p className="text-sm text-center lg:text-lg text-gray-600 px-4">
            Sepertinya ada yang tidak beres. Jangan khawatir, coba muat ulang halaman ini.
          </p>

          <Button
            size="lg"
            radius="sm"
            onPress={() => reset()}
            className="linear-purple text-white"
          >
            Coba Lagi
          </Button>

          {process.env.NODE_ENV === 'development' && (
            <details className="mt-4 max-w-2xl w-full px-4">
              <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                Detail Error (Development Only)
              </summary>
              <pre className="mt-2 p-4 bg-gray-100 rounded-lg text-xs overflow-auto">
                {error.message}
              </pre>
            </details>
          )}
        </div>
      </div>
    </>
  );
}