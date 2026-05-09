import { createContext, useEffect, useState } from "react";
import {
  deleteItemAsync,
  getItemAsync,
  setItemAsync,
} from "expo-secure-store";
import { TOKEN_KEY, USER_KEY } from "../constants/storageKeys";

export const AuthContext = createContext({
  activeUser: null,
  hydrated: false,
  isSignedIn: false,
  token: null,
  signIn: async () => {},
  signOut: async () => {},
});

export default function AuthProvider({ children }) {
  const [activeUser, setActiveUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const hydrateSession = async () => {
      try {
        const savedToken = await getItemAsync(TOKEN_KEY);
        const savedUser = await getItemAsync(USER_KEY);

        if (savedToken && savedUser) {
          setToken(savedToken);
          setActiveUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.warn("Failed to restore LinkedOut session", error);
      } finally {
        setHydrated(true);
      }
    };

    hydrateSession();
  }, []);

  const signIn = async ({ token: nextToken, user }) => {
    await setItemAsync(TOKEN_KEY, nextToken);
    await setItemAsync(USER_KEY, JSON.stringify(user));

    setToken(nextToken);
    setActiveUser(user);
  };

  const signOut = async () => {
    await deleteItemAsync(TOKEN_KEY);
    await deleteItemAsync(USER_KEY);

    setToken(null);
    setActiveUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        activeUser,
        hydrated,
        isSignedIn: Boolean(token && activeUser),
        token,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
