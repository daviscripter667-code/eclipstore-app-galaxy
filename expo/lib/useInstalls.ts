import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useRef, useState } from "react";

import type { StoreItem } from "./catalog";
import { success } from "./haptics";
import { install, uninstall } from "./install";
import { EmptyFileError, type InstallProgress, type InstallResult } from "./install.shared";

export type InstallState =
  | { status: "idle" }
  | { status: "working"; progress: InstallProgress }
  | { status: "done"; result: InstallResult }
  | { status: "error"; reason: "empty" | "failed" };

const KEY = "eclipstore.installs.v1";
const idle: InstallState = { status: "idle" };

export function useInstalls() {
  const [states, setStates] = useState<Record<string, InstallState>>({});
  const running = useRef<Record<string, AbortController>>({});

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as Record<string, InstallResult>;
        setStates((now) => {
          const next = { ...now };
          for (const [id, result] of Object.entries(saved)) if (!next[id]) next[id] = { status: "done", result };
          return next;
        });
      })
      .catch(() => {});
  }, []);

  const set = useCallback((id: string, state: InstallState) => {
    setStates((now) => {
      const next = { ...now, [id]: state };
      if (state.status === "done" || state.status === "idle") {
        const saved: Record<string, InstallResult> = {};
        for (const [key, value] of Object.entries(next)) if (value.status === "done") saved[key] = value.result;
        AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(() => {});
      }
      return next;
    });
  }, []);

  const start = useCallback(
    async (item: StoreItem) => {
      if (running.current[item.id]) return;
      const controller = new AbortController();
      running.current[item.id] = controller;
      set(item.id, { status: "working", progress: { phase: "download", received: 0, total: null } });
      try {
        const result = await install(item, (progress) => set(item.id, { status: "working", progress }), controller.signal);
        set(item.id, { status: "done", result });
        success();
      } catch (error) {
        if (controller.signal.aborted) set(item.id, idle);
        else set(item.id, { status: "error", reason: error instanceof EmptyFileError ? "empty" : "failed" });
      } finally {
        delete running.current[item.id];
      }
    },
    [set],
  );

  const cancel = useCallback((item: StoreItem) => running.current[item.id]?.abort(), []);

  const remove = useCallback(
    (item: StoreItem) => {
      try {
        uninstall(item);
      } catch {}
      set(item.id, idle);
    },
    [set],
  );

  return { stateOf: (id: string) => states[id] ?? idle, start, cancel, remove };
}
