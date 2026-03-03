import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { UserProfile } from "../backend.d";
import { UserRole } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface AppContextType {
  userProfile: UserProfile | null;
  isAdmin: boolean;
  isAuthenticated: boolean;
  isLoadingProfile: boolean;
  setUserProfile: (profile: UserProfile | null) => void;
  refetchProfile: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);

  const refetchProfile = useCallback(async () => {
    if (!actor || isFetching) return;
    setIsLoadingProfile(true);
    try {
      const [profile, adminStatus] = await Promise.all([
        actor.getCallerUserProfile(),
        actor.isCallerAdmin(),
      ]);
      setUserProfile(profile);
      setIsAdmin(adminStatus);
    } catch {
      setUserProfile(null);
      setIsAdmin(false);
    } finally {
      setIsLoadingProfile(false);
    }
  }, [actor, isFetching]);

  useEffect(() => {
    if (actor && !isFetching && identity) {
      void refetchProfile();
    } else if (!identity) {
      setUserProfile(null);
      setIsAdmin(false);
    }
  }, [actor, isFetching, identity, refetchProfile]);

  const value: AppContextType = {
    userProfile,
    isAdmin,
    isAuthenticated: !!identity && !!userProfile,
    isLoadingProfile,
    setUserProfile,
    refetchProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}

export { UserRole };
