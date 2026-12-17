// Muestra un número como precio en colones: 3000 -> ₡3 000
export const formatPrice = (value) =>
  `₡${value.toLocaleString("es-CR", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
