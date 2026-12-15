import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export const login = async (email, password) =>
  (await signInWithEmailAndPassword(auth, email, password)).user;

export async function register({ name, email, password }) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await createCustomerProfile(user, name);
  return user;
}

export async function createCustomerProfile(user, name) {
  await setDoc(doc(db, "users", user.uid), {
    name: name.trim(),
    email: user.email,
    role: "customer",
  });
  await updateProfile(user, { displayName: name.trim() });
}

export const logout = () => signOut(auth);
