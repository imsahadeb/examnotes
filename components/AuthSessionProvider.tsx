"use client";

import { useEffect, useRef } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { mergeLocalProgressWithServer } from "@/lib/learn-tracking";

function ProgressSyncOnSignIn() {
  const { status, data } = useSession();
  const syncedUserRef = useRef<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated") {
      syncedUserRef.current = null;
      return;
    }
    const uid = (data?.user as { id?: string } | undefined)?.id ?? data?.user?.email ?? "authed";
    if (syncedUserRef.current === uid) return;
    syncedUserRef.current = uid;
    void mergeLocalProgressWithServer();
  }, [status, data]);

  return null;
}

export function AuthSessionProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider refetchOnWindowFocus={false}>
      <ProgressSyncOnSignIn />
      {children}
    </SessionProvider>
  );
}
