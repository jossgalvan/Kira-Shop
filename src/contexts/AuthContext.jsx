import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState({
    user: null,
    role: null,
    loading: true,
  });
  useEffect(() => {
    let stopProfile = () => {};
    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopProfile();
      if (!user) {
        setSession({ user: null, role: null, loading: false });
        return;
      }
      setSession({ user, role: null, loading: true });
      stopProfile = onSnapshot(
        doc(db, "users", user.uid),
        (snapshot) => {
          const role = snapshot.data()?.role;
          setSession({
            user,
            role:
              role === "admin"
                ? "admin"
                : role === "customer"
                  ? "customer"
                  : null,
            loading: false,
          });
        },
        () => setSession({ user, role: null, loading: false }),
      );
    });
    return () => {
      stopAuth();
      stopProfile();
    };
  }, []);
  return (
    <AuthContext.Provider value={session}>{children}</AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
