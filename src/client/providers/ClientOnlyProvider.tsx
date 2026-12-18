"use client";

import React, { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

interface ClientOnlyProviderProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * ClientOnlyProvider ensures that children only render on the client-side.
 * This prevents SSR issues with browser-only code like IndexedDB.
 */
export const ClientOnlyProvider: React.FC<ClientOnlyProviderProps> = ({
  children,
  fallback = <div>Loading...</div>
}) => {
  const hasMounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);

  if (!hasMounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};
