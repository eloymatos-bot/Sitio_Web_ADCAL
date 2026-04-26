const translations = {
  es: {
    menu_btn: "Menú",
    nav_inicio: "INICIO",
    nav_nosotros: "NOSOTROS",
    nav_productos: "PRODUCTOS",
    nav_contacto: "CONTACTO",
    lang_btn: "Idiomas",
    lang_es: "Español",
    lang_en: "Inglés",
    logotipo: "LOGOTIPO",
    bienvenida: "Texto de Bienvenida",
    cta_conocer: "¿Quieres conocer ADCAL?",
    deslizar: "Deslizar",
    noticias_titulo: "Ultimas Noticias",
    tarjeta_titulo: "TITULO",
    tarjeta_fecha: "Fecha",
    tarjeta_desc: "Descripción:",
    nosotros_titulo: "NOSOTROS",
    nosotros_frase: "Frase",
    nosotros_btn: "Conócenos",
    productos_titulo: "Productos",
    productos_btn: "Ver productos",
    contacto_titulo: "Contáctanos",
    contacto_btn: "Formulario",
    footer_adcal_desc: "Asociación para el<br>Desarrollo del Campo y<br>la Agricultura Local",
    footer_nav_titulo: "Navegación",
    footer_nav_noticias: "Últimas Noticias",
    footer_nav_nosotros: "Nosotros",
    footer_nav_productos: "Productos",
    footer_nav_contacto: "Contactanos",
    footer_cta_desc: "¿Quieres formar parte de la Asociación<br>de Campesinas Agropecuarias<br>Lunahuana?",
    footer_cta_btn: "Contáctanos",
    footer_copyright: "© 2026 ADCAL · Todos los derechos reservados",
    nosotros_bienvenida: "TEXTO DE BIENVENIDA A NOSOTROS",
    adcal_titulo: "QUE ES ADCAL",
    ofrece_titulo: "QUE OFRECE",
    dirigido_titulo: "A QUIEN VA DIRIGIDO",
    mision_titulo: "Mision",
    vision_titulo: "Vision",
    socios_titulo: "Nuestros Socios",
    socios_desc: "Descripción de los socios",
    productos_bienvenida: "TEXTO DE BIENVENIDA A PRODUCTOS",
    cat_lacteos: "Productos Lácteos",
    cat_agricolas: "Productos Agrícolas",
    ver_categoria: "Ver Categoría",
    collage_titulo: "COLLAGE",
    contacto_bienvenida: "TEXTO DE BIENVENIDA A CONTACTO",
    form_datos: "Datos del Contacto",
    form_nombre: "Nombre completo / Razón social",
    form_correo: "Correo electrónico",
    form_telefono: "Teléfono/Celular",
    form_ruc: "RUC/DNI",
    form_ubicacion: "Ubicación y Mensaje",
    form_departamento: "Departamento",
    form_distrito: "Distrito",
    form_provincia: "Provincia",
    form_conociste: "¿Como nos conociste?",
    form_mensaje: "Mensaje y Observación",
    form_enviar: "Enviar",
    form_privacidad: "Privacidad y seguridad",
    contacto_ubicacion: "UBICACIÓN",
    contacto_telefono: "TELÉFONO",
    contacto_correo: "CORREO",
    contacto_horario: "HORARIO DE ATENCIÓN",
    contacto_experiencia: "+15 años de experiencia",
    contacto_proveedores: "Proveedores y acopiadores activos",
    carrusel_frase_0: "LECHE",
    carrusel_frase_1: "QUESO",
    carrusel_frase_2: "YOGUR"
  },
  en: {
    menu_btn: "Menu",
    nav_inicio: "HOME",
    nav_nosotros: "ABOUT US",
    nav_productos: "PRODUCTS",
    nav_contacto: "CONTACT",
    lang_btn: "Languages",
    lang_es: "Spanish",
    lang_en: "English",
    logotipo: "LOGO",
    bienvenida: "Welcome Text",
    cta_conocer: "Want to know ADCAL?",
    deslizar: "Swipe",
    noticias_titulo: "Latest News",
    tarjeta_titulo: "TITLE",
    tarjeta_fecha: "Date",
    tarjeta_desc: "Description:",
    nosotros_titulo: "ABOUT US",
    nosotros_frase: "Phrase",
    nosotros_btn: "Get to know us",
    productos_titulo: "Products",
    productos_btn: "See products",
    contacto_titulo: "Contact Us",
    contacto_btn: "Form",
    footer_adcal_desc: "Association for the<br>Development of the Countryside and<br>Local Agriculture",
    footer_nav_titulo: "Navigation",
    footer_nav_noticias: "Latest News",
    footer_nav_nosotros: "About Us",
    footer_nav_productos: "Products",
    footer_nav_contacto: "Contact Us",
    footer_cta_desc: "Do you want to be part of the Association<br>of Peasant Farmers<br>Lunahuana?",
    footer_cta_btn: "Contact Us",
    footer_copyright: "© 2026 ADCAL · All rights reserved",
    nosotros_bienvenida: "WELCOME TEXT ABOUT US",
    adcal_titulo: "WHAT IS ADCAL",
    ofrece_titulo: "WHAT WE OFFER",
    dirigido_titulo: "WHO IS IT FOR",
    mision_titulo: "Mission",
    vision_titulo: "Vision",
    socios_titulo: "Our Partners",
    socios_desc: "Partners description",
    productos_bienvenida: "WELCOME TEXT TO PRODUCTS",
    cat_lacteos: "Dairy Products",
    cat_agricolas: "Agricultural Products",
    ver_categoria: "View Category",
    collage_titulo: "COLLAGE",
    contacto_bienvenida: "WELCOME TEXT TO CONTACT",
    form_datos: "Contact Details",
    form_nombre: "Full name / Business name",
    form_correo: "Email",
    form_telefono: "Phone/Mobile",
    form_ruc: "RUC/ID",
    form_ubicacion: "Location and Message",
    form_departamento: "Department",
    form_distrito: "District",
    form_provincia: "Province",
    form_conociste: "How did you find us?",
    form_mensaje: "Message and Notes",
    form_enviar: "Send",
    form_privacidad: "Privacy and security",
    contacto_ubicacion: "LOCATION",
    contacto_telefono: "PHONE",
    contacto_correo: "EMAIL",
    contacto_horario: "BUSINESS HOURS",
    contacto_experiencia: "+15 years of experience",
    contacto_proveedores: "Active suppliers and collectors",
    carrusel_frase_0: "MILK",
    carrusel_frase_1: "CHEESE",
    carrusel_frase_2: "YOGURT"
  }
};

// Función para aplicar traducciones en toda la página
function setLanguage(lang) {
  localStorage.setItem("selectedLang", lang);
  if (!translations[lang]) return;

  // Traducir todos los elementos con data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key]; // innerHTML porque hay etiquetas <br>
    }
  });

  // Notificar a otros scripts (ej. carrusel.js) que el idioma cambió
  window.dispatchEvent(new Event('languageChanged'));
}

// Cargar idioma preferido al iniciar (por defecto español)
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("selectedLang") || "es";
  setLanguage(savedLang);
});

window.translations = translations;
window.setLanguage = setLanguage;
