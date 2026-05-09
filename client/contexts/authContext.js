import { createContext, useEffect, useState } from "react";
import {
  deleteItemAsync,
  getItemAsync,
  setItemAsync,
} from "expo-secure-store";
import { demoAccounts } from "../data/dummyData";

const SESSION_KEY = "linkedout-demo-session";

export const AuthContext = createContext({
  activeUser: null,
  hydrated: false,
  isSignedIn: false,
  signIn: async () => {},
  signOut: async () => {},
});

export default function AuthProvider({ children }) {
  const [activeUser, setActiveUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrateSession = async () => {
      try {
        const savedSession = await getItemAsync(SESSION_KEY);

        if (savedSession) {
          const parsedSession = JSON.parse(savedSession);
          const matchedAccount = demoAccounts.find(
            (account) => account.id === parsedSession.id,
          );

          if (matchedAccount) {
            setActiveUser(matchedAccount);
          }
        }
      } catch (error) {
        console.warn("Failed to restore LinkedOut session", error);
      } finally {
        setHydrated(true);
      }
    };

    hydrateSession();
  }, []);

  const signIn = async (user) => {
    setActiveUser(user);
    await setItemAsync(SESSION_KEY, JSON.stringify({ id: user.id }));
  };

  const signOut = async () => {
    setActiveUser(null);
    await deleteItemAsync(SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        activeUser,
        hydrated,
        isSignedIn: Boolean(activeUser),
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
