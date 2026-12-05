"use client";

import Script from "next/script";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

type TurnstileOptions = {
  sitekey: string;
  action: string;
  size: "invisible";
  execution: "execute";
  appearance: "interaction-only";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type TurnstileFieldHandle = {
  execute: () => Promise<string>;
};

type PendingToken = {
  resolve: (token: string) => void;
  reject: (error: Error) => void;
  timeoutId: number;
};

export const TurnstileField = forwardRef<
  TurnstileFieldHandle,
  { siteKey: string; action: string }
>(function TurnstileField({ siteKey, action }, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const pendingRef = useRef<PendingToken | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    if (!siteKey || !scriptLoaded || !containerRef.current) return;
    const api = window.turnstile;
    if (!api) {
      setScriptFailed(true);
      return;
    }

    const rejectPending = (message: string) => {
      const pending = pendingRef.current;
      if (!pending) return;
      window.clearTimeout(pending.timeoutId);
      pendingRef.current = null;
      pending.reject(new Error(message));
    };

    let widgetId: string;
    try {
      widgetId = api.render(containerRef.current, {
        sitekey: siteKey,
        action,
        size: "invisible",
        execution: "execute",
        appearance: "interaction-only",
        callback: (token) => {
          const pending = pendingRef.current;
          if (!pending) return;
          window.clearTimeout(pending.timeoutId);
          pendingRef.current = null;
          pending.resolve(token);
        },
        "error-callback": () => rejectPending("Turnstile verification failed."),
        "expired-callback": () => rejectPending("Turnstile verification expired."),
      });
    } catch (error) {
      console.error("Could not render the Turnstile widget:", error);
      setScriptFailed(true);
      return;
    }
    widgetIdRef.current = widgetId;

    return () => {
      rejectPending("Turnstile verification was cancelled.");
      api.remove(widgetId);
      widgetIdRef.current = null;
    };
  }, [action, scriptLoaded, siteKey]);

  useImperativeHandle(
    ref,
    () => ({
      execute: () =>
        new Promise((resolve, reject) => {
          const api = window.turnstile;
          const widgetId = widgetIdRef.current;
          if (scriptFailed || !api || !widgetId) {
            reject(new Error("Turnstile is unavailable."));
            return;
          }
          if (pendingRef.current) {
            reject(new Error("Turnstile verification is already running."));
            return;
          }

          const timeoutId = window.setTimeout(() => {
            const pending = pendingRef.current;
            if (!pending) return;
            pendingRef.current = null;
            pending.reject(new Error("Turnstile verification timed out."));
            api.reset(widgetId);
          }, 30_000);

          pendingRef.current = { resolve, reject, timeoutId };
          try {
            api.reset(widgetId);
            api.execute(widgetId);
          } catch (error) {
            window.clearTimeout(timeoutId);
            pendingRef.current = null;
            reject(
              error instanceof Error
                ? error
                : new Error("Turnstile verification failed."),
            );
          }
        }),
    }),
    [scriptFailed],
  );

  return (
    <>
      {siteKey && (
        <Script
          id="cloudflare-turnstile"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptLoaded(true)}
          onError={() => setScriptFailed(true)}
        />
      )}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden"
      />
    </>
  );
});
