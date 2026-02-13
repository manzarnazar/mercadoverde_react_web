/**
 * Generates src/language/es.js from en.js with Spanish translations.
 * Uses a mapping for common strings; unmapped keys keep English (same keys as en.js, no Arabic).
 */
const fs = require("fs");
const path = require("path");

const enPath = path.join(__dirname, "../src/language/en.js");
const esPath = path.join(__dirname, "../src/language/es.js");

const enContent = fs.readFileSync(enPath, "utf8");
const match = enContent.match(/export const english = (\{[\s\S]*\});\s*$/m);
if (!match) throw new Error("Could not parse en.js");
const english = Function('"use strict"; return ' + match[1])();

// Spanish translations for common UI strings (key = English value for lookup)
const esMap = {
  " ": " ",
  " Add New +": " Añadir nuevo +",
  " Add new address": " Añadir nueva dirección",
  " Change": " Cambiar",
  " Loyalty Points": " Puntos de fidelidad",
  " Reviews": " Reseñas",
  " Show less": " Mostrar menos",
  " Terms & Conditions": " Términos y condiciones",
  "%": "%",
  "% OFF": "% DESCUENTO",
  "% discount": "% descuento",
  "% off": "% de descuento",
  "% off on all foods": "% de descuento en todos los alimentos",
  "&": "&",
  "(Choose Payment Method)": "(Elegir método de pago)",
  "(Due)": "(Pendiente)",
  "(Faster & secure way to pay bill)": "(Forma rápida y segura de pagar)",
  "(Non-Veg)": "(No vegetariano)",
  "(Vat/Tax incl.)": "(IVA/impuestos incl.)",
  "(Veg)": "(Vegetariano)",
  "(optional)": "(opcional)",
  "(required)": "(requerido)",
  "...Read more": "...Leer más",
  "/day": "/día",
  "/hr": "/h",
  "/km": "/km",
  "24/7 Helpline": "Línea de ayuda 24/7",
  "A Module has been selected.": "Se ha seleccionado un módulo.",
  "A module has been selected.": "Se ha seleccionado un módulo.",
  "A module must be selected to continue.": "Debe seleccionar un módulo para continuar.",
  "A store must be selected to continue": "Debe seleccionar una tienda para continuar",
  "A to Z": "A a Z",
  "About Us": "Sobre nosotros",
  "About us": "Sobre nosotros",
  "Accept": "Aceptar",
  "Account Info": "Info de cuenta",
  "Account Information": "Información de la cuenta",
  "Account has been deleted": "La cuenta ha sido eliminada",
  "Action": "Acción",
  "Active Order": "Pedido activo",
  "Active orders": "Pedidos activos",
  "Add Address": "Añadir dirección",
  "Add Custom Note": "Añadir nota personalizada",
  "Add Cutlery": "Añadir cubiertos",
  "Add Fund": "Añadir fondos",
  "Add Fund to Wallet": "Añadir fondos a la billetera",
  "Add Image": "Añadir imagen",
  "Add New": "Añadir nuevo",
  "Add New +": "Añadir nuevo +",
  "Add New Address": "Añadir nueva dirección",
  "Add to Cart": "Añadir al carrito",
  "Add to cart": "Añadir al carrito",
  "Add to favorite": "Añadir a favoritos",
  "Add to wishlist": "Añadir a la lista de deseos",
  "Address": "Dirección",
  "All": "Todos",
  "Amount": "Monto",
  "Apply": "Aplicar",
  "Back": "Atrás",
  "Back to Home": "Volver al inicio",
  "Back to home": "Volver al inicio",
  "Cancel": "Cancelar",
  "Cart": "Carrito",
  "Cart is Empty": "El carrito está vacío",
  "Cash on delivery": "Pago contra entrega",
  "Categories": "Categorías",
  "Change": "Cambiar",
  "Change language": "Cambiar idioma",
  "Checkout": "Pagar",
  "Clear": "Limpiar",
  "Close": "Cerrar",
  "Continue": "Continuar",
  "Continue Shopping": "Seguir comprando",
  "Coupon Applied": "Cupón aplicado",
  "Delete": "Eliminar",
  "Delivery": "Entrega",
  "Delivery Address": "Dirección de entrega",
  "Delivery Fee": "Tarifa de entrega",
  "Description": "Descripción",
  "Discount": "Descuento",
  "Done": "Listo",
  "Download": "Descargar",
  "Edit": "Editar",
  "Email": "Correo electrónico",
  "Filter": "Filtrar",
  "Food": "Comida",
  "Free": "Gratis",
  "Free Delivery": "Envío gratis",
  "Help & Support": "Ayuda y soporte",
  "History": "Historial",
  "Home": "Inicio",
  "Login": "Iniciar sesión",
  "Logout": "Cerrar sesión",
  "My Account": "Mi cuenta",
  "My Orders": "Mis pedidos",
  "Name": "Nombre",
  "No": "No",
  "Order": "Pedido",
  "Orders": "Pedidos",
  "Password": "Contraseña",
  "Payment": "Pago",
  "Phone": "Teléfono",
  "Place Order": "Realizar pedido",
  "Price": "Precio",
  "Profile": "Perfil",
  "Register": "Registrarse",
  "Remove": "Eliminar",
  "Save": "Guardar",
  "Search": "Buscar",
  "Sign In": "Iniciar sesión",
  "Sign Up": "Registrarse",
  "Submit": "Enviar",
  "Total": "Total",
  "Update": "Actualizar",
  "View Details": "Ver detalles",
  "Yes": "Sí",
  "Language has been changed": "El idioma ha sido cambiado",
  "Are you sure to change the language?": "¿Está seguro de cambiar el idioma?",
  "The browser will refresh to get translated content.": "El navegador se actualizará para obtener el contenido traducido.",
  "Language": "Idioma",
  "Loading...": "Cargando...",
  "No Data Found": "No se encontraron datos",
  "Please login": "Por favor inicie sesión",
  "Something went wrong.": "Algo salió mal.",
  "Welcome to 6amMart!": "¡Bienvenido a 6amMart!",
};

function translate(value) {
  if (value == null || typeof value !== "string") return value;
  return esMap[value] !== undefined ? esMap[value] : value;
}

const spanish = {};
for (const [key, value] of Object.entries(english)) {
  spanish[key] = translate(value);
}

const lines = ["export const spain = {"];
for (const [key, value] of Object.entries(spanish)) {
  const escapedKey = JSON.stringify(key);
  const escapedVal = JSON.stringify(value);
  lines.push(`  ${escapedKey}: ${escapedVal},`);
}
lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, "");
lines.push("};");
lines.push("");

fs.writeFileSync(esPath, lines.join("\n"), "utf8");
console.log("Generated", esPath, "with", Object.keys(spanish).length, "keys");
