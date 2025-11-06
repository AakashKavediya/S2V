import React, { createContext, useContext, useMemo, useState } from 'react';

export type User = {
  id?: string;
  firstname: string;
  lastname: string;
  phoneno: string;
  email: string;
};

type UserContextValue = {
  user: User | null;
  setUser: (u: User | null) => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const value = useMemo(() => ({ user, setUser }), [user]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
}



