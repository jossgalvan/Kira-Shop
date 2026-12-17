import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const productsRef = collection(db, "productos");
const categoriesRef = collection(db, "categorias");

const toList = (snapshot) =>
  snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

// Escuchan los cambios en tiempo real. Devuelven la función para dejar de escuchar.
export const watchProducts = (onData, onError) =>
  onSnapshot(productsRef, (snapshot) => onData(toList(snapshot)), onError);

// Solo los productos visibles: es lo que puede ver un cliente.
export const watchCatalog = (onData, onError) =>
  onSnapshot(
    query(productsRef, where("activo", "==", true)),
    (snapshot) => onData(toList(snapshot)),
    onError,
  );

// Un solo producto. Entrega null si no existe.
export const watchProduct = (id, onData, onError) =>
  onSnapshot(
    doc(db, "productos", id),
    (item) => onData(item.exists() ? { id: item.id, ...item.data() } : null),
    onError,
  );

export const watchCategories = (onData, onError) =>
  onSnapshot(categoriesRef, (snapshot) => onData(toList(snapshot)), onError);

export const createCategory = (nombre) =>
  addDoc(categoriesRef, { nombre: nombre.trim(), descripcion: "" });

export const createProduct = (product) =>
  addDoc(productsRef, { ...product, creado: serverTimestamp() });

export const updateProduct = (id, changes) =>
  updateDoc(doc(db, "productos", id), changes);

export const deleteProduct = (id) => deleteDoc(doc(db, "productos", id));
