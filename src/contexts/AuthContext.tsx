import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Returns true/false when the role is known, or null when it could not be checked
// (e.g. a flaky mobile connection). Retries before giving up.
const fetchAdminRole = async (userId: string): Promise<boolean | null> => {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();
    if (!error) return !!data;
    console.error("Error checking admin role:", error);
    await wait(600 * (attempt + 1));
  }
  return null;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [roleLoading, setRoleLoading] = useState(false);
  const checkedUserId = useRef<string | null>(null);
  const isAdminRef = useRef(false);

  useEffect(() => {
    const applySession = (next: Session | null) => {
      setSession(next);
      setUser(next?.user ?? null);
      setSessionLoading(false);

      const userId = next?.user?.id ?? null;
      if (!userId) {
        checkedUserId.current = null;
        isAdminRef.current = false;
        setIsAdmin(false);
        setRoleLoading(false);
        return;
      }
      // Token refreshes keep the same user: don't re-check or reset the role.
      if (checkedUserId.current === userId) return;
      checkedUserId.current = userId;
      setRoleLoading(true);

      // Defer to avoid calling Supabase inside the auth callback.
      setTimeout(async () => {
        const admin = await fetchAdminRole(userId);
        if (checkedUserId.current !== userId) return;
        if (admin === null) {
          // Unknown: keep previous value and allow a later retry.
          checkedUserId.current = isAdminRef.current ? userId : null;
        } else {
          isAdminRef.current = admin;
          setIsAdmin(admin);
        }
        setRoleLoading(false);
      }, 0);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => applySession(s));
    supabase.auth.getSession().then(({ data: { session: s } }) => applySession(s));

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signUp = async (email: string, password: string) => {
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectUrl },
    });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    checkedUserId.current = null;
    isAdminRef.current = false;
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAdmin,
        isLoading: sessionLoading || roleLoading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
