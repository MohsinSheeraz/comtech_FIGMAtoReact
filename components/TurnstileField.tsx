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
  size: "invisible" | "flexible";
  execution: "execute" | "render";
  appearance: "interaction-only" | "always";
  theme?: "dark" | "light" | "auto";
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
  /* visible mode: clears the tick so the next submission needs a fresh one */
  reset: () => void;
};

type PendingToken = {
  resolve: (token: string) => void;
  reject: (error: Error) => void;
  timeoutId: number;
};

export const TurnstileField = forwardRef<
  TurnstileFieldHandle,
  /* visible: shows the "Verify you are human" tick box instead of the invisible check */
  { siteKey: string; action: string; visible?: boolean; onChange?: (ticked: boolean) => void }
>(function TurnstileField({ siteKey, action, visible = false, onChange }, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const pendingRef = useRef<PendingToken | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);
  const tokenRef = useRef("");
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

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
        ...(visible
          ? { size: "flexible" as const, execution: "render" as const, appearance: "always" as const, theme: (document.documentElement.dataset.theme === "light" ? "light" : "dark") as "light" | "dark" }
          : { size: "invisible" as const, execution: "execute" as const, appearance: "interaction-only" as const }),
        callback: (token) => {
          if (visible) {
            tokenRef.current = token;
            onChangeRef.current?.(true);
            return;
          }
          const pending = pendingRef.current;
          if (!pending) return;
          window.clearTimeout(pending.timeoutId);
          pendingRef.current = null;
          pending.resolve(token);
        },
        "error-callback": () => {
          tokenRef.current = "";
          onChangeRef.current?.(false);
          rejectPending("Turnstile verification failed.");
        },
        "expired-callback": () => {
          tokenRef.current = "";
          onChangeRef.current?.(false);
          rejectPending("Turnstile verification expired.");
        },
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
  }, [action, scriptLoaded, siteKey, visible]);

  useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        tokenRef.current = "";
        onChangeRef.current?.(false);
        const api = window.turnstile;
        if (api && widgetIdRef.current) api.reset(widgetIdRef.current);
      },
      execute: () =>
        new Promise((resolve, reject) => {
          const api = window.turnstile;
          const widgetId = widgetIdRef.current;
          if (visible) {
            if (tokenRef.current) resolve(tokenRef.current);
            else reject(new Error("Please tick the “Verify you are human” box before sending."));
            return;
          }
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
    [scriptFailed, visible],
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
      {visible ? (
        <div ref={containerRef} className="min-h-[65px] w-full max-w-[400px]" />
      ) : (
        <div
          ref={containerRef}
          aria-hidden="true"
          className="absolute h-0 w-0 overflow-hidden"
        />
      )}
    </>
  );
});
