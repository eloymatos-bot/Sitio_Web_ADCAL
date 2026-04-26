import re

# ============================================================
# FUENTE ÚNICA DE TRADUCCIONES
# Cada entrada tiene:
#   key    → atributo data-i18n
#   es     → texto en español
#   en     → texto en inglés
#   find   → (opcional) texto a buscar en index.html
#   replace → (opcional) reemplazo con data-i18n en index.html
# Si no tiene find/replace, solo se usa para el diccionario
# ============================================================

entries = [
    # --- Menu ---
    {"key": "menu_btn", "es": "Menú", "en": "Menu",
     "find": 'aria-controls="menuList" aria-expanded="false">\n                    Menú\n                </button>',
     "replace": 'aria-controls="menuList" aria-expanded="false">\n                    <span data-i18n="menu_btn">Menú</span>\n                </button>'},
    {"key": "nav_inicio", "es": "INICIO", "en": "HOME",
     "find": 'class="block px-2 py-0.5 w-full h-full">INICIO</a>',
     "replace": 'class="block px-2 py-0.5 w-full h-full" data-i18n="nav_inicio">INICIO</a>'},
    {"key": "nav_nosotros", "es": "NOSOTROS", "en": "ABOUT US",
     "find": 'class="block px-2 py-0.5 w-full h-full">NOSOTROS</a>',
     "replace": 'class="block px-2 py-0.5 w-full h-full" data-i18n="nav_nosotros">NOSOTROS</a>'},
    {"key": "nav_productos", "es": "PRODUCTOS", "en": "PRODUCTS",
     "find": 'class="block px-2 py-0.5 w-full h-full">PRODUCTOS</a>',
     "replace": 'class="block px-2 py-0.5 w-full h-full" data-i18n="nav_productos">PRODUCTOS</a>'},
    {"key": "nav_contacto", "es": "CONTACTO", "en": "CONTACT",
     "find": 'class="block px-2 py-0.5 w-full h-full">CONTACTO</a>',
     "replace": 'class="block px-2 py-0.5 w-full h-full" data-i18n="nav_contacto">CONTACTO</a>'},

    # --- Idiomas ---
    {"key": "lang_btn", "es": "Idiomas", "en": "Languages",
     "find": '<span id="langText">Idiomas</span>',
     "replace": '<span id="langText" data-i18n="lang_btn">Idiomas</span>'},
    {"key": "lang_es", "es": "Español", "en": "Spanish",
     "find": 'data-lang="es">Español</li>',
     "replace": 'data-lang="es" data-i18n="lang_es">Español</li>'},
    {"key": "lang_en", "es": "Inglés", "en": "English",
     "find": 'data-lang="en">Inglés</li>',
     "replace": 'data-lang="en" data-i18n="lang_en">Inglés</li>'},

    # --- Header & Banner ---
    {"key": "logotipo", "es": "LOGOTIPO", "en": "LOGO",
     "find": '<span class="z-10 text-lg px-2 bg-wireframeBg">LOGOTIPO</span>',
     "replace": '<span class="z-10 text-lg px-2 bg-wireframeBg" data-i18n="logotipo">LOGOTIPO</span>'},
    {"key": "bienvenida", "es": "Texto de Bienvenida", "en": "Welcome Text",
     "find": '<h1 class="text-xl tracking-wider uppercase text-black">\n                    Texto de Bienvenida\n                </h1>',
     "replace": '<h1 class="text-xl tracking-wider uppercase text-black" data-i18n="bienvenida">\n                    Texto de Bienvenida\n                </h1>'},
    {"key": "cta_conocer", "es": "¿Quieres conocer ADCAL?", "en": "Want to know ADCAL?",
     "find": '¿Quieres conocer ADCAL?\n            </button>',
     "replace": '<span data-i18n="cta_conocer">¿Quieres conocer ADCAL?</span>\n            </button>'},
    {"key": "deslizar", "es": "Deslizar", "en": "Swipe",
     "find": '<span class="text-sm">Deslizar</span>',
     "replace": '<span class="text-sm" data-i18n="deslizar">Deslizar</span>'},

    # --- Noticias ---
    {"key": "noticias_titulo", "es": "Ultimas Noticias", "en": "Latest News",
     "find": '<h2 class="text-2xl tracking-wide text-black">Ultimas Noticias</h2>',
     "replace": '<h2 class="text-2xl tracking-wide text-black" data-i18n="noticias_titulo">Ultimas Noticias</h2>'},
    {"key": "tarjeta_titulo", "es": "TITULO", "en": "TITLE",
     "find": '<h3 class="text-2xl font-normal tracking-wide mb-1">TITULO</h3>',
     "replace": '<h3 class="text-2xl font-normal tracking-wide mb-1" data-i18n="tarjeta_titulo">TITULO</h3>'},
    {"key": "tarjeta_fecha", "es": "Fecha", "en": "Date",
     "find": '<p class="text-gray-500 text-sm mb-5">Fecha</p>',
     "replace": '<p class="text-gray-500 text-sm mb-5" data-i18n="tarjeta_fecha">Fecha</p>'},
    {"key": "tarjeta_desc", "es": "Descripción:", "en": "Description:",
     "find": '<span class="text-black text-sm mr-2 font-medium">Descripción:</span>',
     "replace": '<span class="text-black text-sm mr-2 font-medium" data-i18n="tarjeta_desc">Descripción:</span>'},

    # --- Nosotros ---
    {"key": "nosotros_titulo", "es": "NOSOTROS", "en": "ABOUT US",
     "find": '<h2 class="text-xl tracking-wider uppercase">NOSOTROS</h2>',
     "replace": '<h2 class="text-xl tracking-wider uppercase" data-i18n="nosotros_titulo">NOSOTROS</h2>'},
    {"key": "nosotros_frase", "es": "Frase", "en": "Phrase",
     "find": '<span class="text-base text-gray-800">Frase</span>',
     "replace": '<span class="text-base text-gray-800" data-i18n="nosotros_frase">Frase</span>'},
    {"key": "nosotros_btn", "es": "Conócenos", "en": "Get to know us",
     "find": 'Conócenos\n                    </a>',
     "replace": '<span data-i18n="nosotros_btn">Conócenos</span>\n                    </a>'},

    # --- Productos ---
    {"key": "productos_titulo", "es": "Productos", "en": "Products",
     "find": '<h2 class="absolute top-12 left-16 text-4xl font-normal tracking-wide z-10 text-black">\n                Productos\n            </h2>',
     "replace": '<h2 class="absolute top-12 left-16 text-4xl font-normal tracking-wide z-10 text-black" data-i18n="productos_titulo">\n                Productos\n            </h2>'},
    {"key": "productos_btn", "es": "Ver productos", "en": "See products",
     "find": 'Ver productos\n            </a>',
     "replace": '<span data-i18n="productos_btn">Ver productos</span>\n            </a>'},

    # --- Contacto ---
    {"key": "contacto_titulo", "es": "Contáctanos", "en": "Contact Us",
     "find": '<h2 class="text-2xl font-normal tracking-wide">Contáctanos</h2>',
     "replace": '<h2 class="text-2xl font-normal tracking-wide" data-i18n="contacto_titulo">Contáctanos</h2>'},
    {"key": "contacto_btn", "es": "Formulario", "en": "Form",
     "find": 'Formulario\n                    </a>',
     "replace": '<span data-i18n="contacto_btn">Formulario</span>\n                    </a>'},

    # --- Footer ---
    {"key": "footer_adcal_desc", "es": "Asociación para el<br>Desarrollo del Campo y<br>la Agricultura Local",
     "en": "Association for the<br>Development of the Countryside and<br>Local Agriculture",
     "find": '<div class="bg-[#e0e0e0] px-3 py-2 w-full max-w-[280px] text-sm text-gray-800 leading-snug">\n                    Asociación para el<br>\n                    Desarrollo del Campo y<br>\n                    la Agricultura Local\n                </div>',
     "replace": '<div class="bg-[#e0e0e0] px-3 py-2 w-full max-w-[280px] text-sm text-gray-800 leading-snug" data-i18n="footer_adcal_desc">\n                    Asociación para el<br>Desarrollo del Campo y<br>la Agricultura Local\n                </div>'},
    {"key": "footer_nav_titulo", "es": "Navegación", "en": "Navigation",
     "find": '<div class="bg-[#e0e0e0] px-4 py-1 text-sm text-gray-800 mb-1" style="width: max-content;">\n                    Navegación\n                </div>',
     "replace": '<div class="bg-[#e0e0e0] px-4 py-1 text-sm text-gray-800 mb-1" style="width: max-content;" data-i18n="footer_nav_titulo">\n                    Navegación\n                </div>'},
    {"key": "footer_nav_noticias", "es": "Últimas Noticias", "en": "Latest News",
     "find": 'Últimas Noticias\n                </a>',
     "replace": '<span data-i18n="footer_nav_noticias">Últimas Noticias</span>\n                </a>'},
    {"key": "footer_nav_nosotros", "es": "Nosotros", "en": "About Us",
     "find": 'Nosotros\n                </a>',
     "replace": '<span data-i18n="footer_nav_nosotros">Nosotros</span>\n                </a>'},
    {"key": "footer_nav_productos", "es": "Productos", "en": "Products",
     "find": 'Productos\n                </a>',
     "replace": '<span data-i18n="footer_nav_productos">Productos</span>\n                </a>'},
    {"key": "footer_nav_contacto", "es": "Contactanos", "en": "Contact Us",
     "find": 'Contactanos\n                </a>',
     "replace": '<span data-i18n="footer_nav_contacto">Contactanos</span>\n                </a>'},
    {"key": "footer_cta_desc", "es": "¿Quieres formar parte de la Asociación<br>de Campesinas Agropecuarias<br>Lunahuana?",
     "en": "Do you want to be part of the Association<br>of Peasant Farmers<br>Lunahuana?",
     "find": '<div class="bg-[#e0e0e0] px-4 py-3 w-full text-sm text-gray-800 leading-snug">\n                    ¿Quieres formar parte de la Asociación<br>\n                    de Campesinas Agropecuarias<br>\n                    Lunahuana?\n                </div>',
     "replace": '<div class="bg-[#e0e0e0] px-4 py-3 w-full text-sm text-gray-800 leading-snug" data-i18n="footer_cta_desc">\n                    ¿Quieres formar parte de la Asociación<br>de Campesinas Agropecuarias<br>Lunahuana?\n                </div>'},
    {"key": "footer_cta_btn", "es": "Contáctanos", "en": "Contact Us",
     "find": 'Contáctanos\n                </a>',
     "replace": '<span data-i18n="footer_cta_btn">Contáctanos</span>\n                </a>'},
    {"key": "footer_copyright", "es": "© 2026 ADCAL · Todos los derechos reservados", "en": "© 2026 ADCAL · All rights reserved",
     "find": '<p class="text-sm text-gray-800 tracking-wide">\n                © 2026 ADCAL · Todos los derechos reservados\n            </p>',
     "replace": '<p class="text-sm text-gray-800 tracking-wide" data-i18n="footer_copyright">\n                © 2026 ADCAL · Todos los derechos reservados\n            </p>'},

    # --- Nosotros (página) ---
    {"key": "nosotros_bienvenida", "es": "TEXTO DE BIENVENIDA A NOSOTROS", "en": "WELCOME TEXT ABOUT US"},
    {"key": "adcal_titulo", "es": "QUE ES ADCAL", "en": "WHAT IS ADCAL"},
    {"key": "ofrece_titulo", "es": "QUE OFRECE", "en": "WHAT WE OFFER"},
    {"key": "dirigido_titulo", "es": "A QUIEN VA DIRIGIDO", "en": "WHO IS IT FOR"},
    {"key": "mision_titulo", "es": "Mision", "en": "Mission"},
    {"key": "vision_titulo", "es": "Vision", "en": "Vision"},
    {"key": "socios_titulo", "es": "Nuestros Socios", "en": "Our Partners"},
    {"key": "socios_desc", "es": "Descripción de los socios", "en": "Partners description"},

    # --- Productos (página) ---
    {"key": "productos_bienvenida", "es": "TEXTO DE BIENVENIDA A PRODUCTOS", "en": "WELCOME TEXT TO PRODUCTS"},
    {"key": "cat_lacteos", "es": "Productos Lácteos", "en": "Dairy Products"},
    {"key": "cat_agricolas", "es": "Productos Agrícolas", "en": "Agricultural Products"},
    {"key": "ver_categoria", "es": "Ver Categoría", "en": "View Category"},
    {"key": "collage_titulo", "es": "COLLAGE", "en": "COLLAGE"},

    # --- Contacto (página) ---
    {"key": "contacto_bienvenida", "es": "TEXTO DE BIENVENIDA A CONTACTO", "en": "WELCOME TEXT TO CONTACT"},
    {"key": "form_datos", "es": "Datos del Contacto", "en": "Contact Details"},
    {"key": "form_nombre", "es": "Nombre completo / Razón social", "en": "Full name / Business name"},
    {"key": "form_correo", "es": "Correo electrónico", "en": "Email"},
    {"key": "form_telefono", "es": "Teléfono/Celular", "en": "Phone/Mobile"},
    {"key": "form_ruc", "es": "RUC/DNI", "en": "RUC/ID"},
    {"key": "form_ubicacion", "es": "Ubicación y Mensaje", "en": "Location and Message"},
    {"key": "form_departamento", "es": "Departamento", "en": "Department"},
    {"key": "form_distrito", "es": "Distrito", "en": "District"},
    {"key": "form_provincia", "es": "Provincia", "en": "Province"},
    {"key": "form_conociste", "es": "¿Como nos conociste?", "en": "How did you find us?"},
    {"key": "form_mensaje", "es": "Mensaje y Observación", "en": "Message and Notes"},
    {"key": "form_enviar", "es": "Enviar", "en": "Send"},
    {"key": "form_privacidad", "es": "Privacidad y seguridad", "en": "Privacy and security"},
    {"key": "contacto_ubicacion", "es": "UBICACIÓN", "en": "LOCATION"},
    {"key": "contacto_telefono", "es": "TELÉFONO", "en": "PHONE"},
    {"key": "contacto_correo", "es": "CORREO", "en": "EMAIL"},
    {"key": "contacto_horario", "es": "HORARIO DE ATENCIÓN", "en": "BUSINESS HOURS"},
    {"key": "contacto_experiencia", "es": "+15 años de experiencia", "en": "+15 years of experience"},
    {"key": "contacto_proveedores", "es": "Proveedores y acopiadores activos", "en": "Active suppliers and collectors"},

    # --- Carrusel (solo traducciones) ---
    {"key": "carrusel_frase_0", "es": "LECHE", "en": "MILK"},
    {"key": "carrusel_frase_1", "es": "QUESO", "en": "CHEESE"},
    {"key": "carrusel_frase_2", "es": "YOGUR", "en": "YOGURT"},
]

# ============================================================
# 1. MODIFICAR index.html (inyectar data-i18n)
# ============================================================

html_path = r'c:\Users\Fatima\Documents\Trabajo de ADCAL\TDW\templates\index.html'
with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

for entry in entries:
    if "find" in entry:
        if entry["find"] not in html:
            print(f"NOT FOUND: {entry['key']} → {entry['find'][:60]}...")
        html = html.replace(entry["find"], entry["replace"])

# Inyectar el script translations.js antes de menu.js
if "translations.js" not in html:
    html = html.replace("<!-- Inicio: scripts -->", "<!-- Inicio: scripts -->\n    <script src=\"{{ url_for('static', filename='js/translations.js') }}\"></script>")

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("index.html actualizado")

# ============================================================
# 2. GENERAR translations.js (diccionario + función)
# ============================================================

js_path = r'c:\Users\Fatima\Documents\Trabajo de ADCAL\TDW\static\js\translations.js'

def escape_js(s):
    return s.replace('\\', '\\\\').replace('"', '\\"').replace("'", "\\'").replace('\n', '\\n')

es_lines = []
en_lines = []
for entry in entries:
    es_lines.append(f'    {entry["key"]}: "{escape_js(entry["es"])}"')
    en_lines.append(f'    {entry["key"]}: "{escape_js(entry["en"])}"')

dict_es = ',\n'.join(es_lines)
dict_en = ',\n'.join(en_lines)

js_content = f'''const translations = {{
  es: {{
{dict_es}
  }},
  en: {{
{dict_en}
  }}
}};

''' + r'''// Función para aplicar traducciones en toda la página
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
'''

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(js_content)
print("translations.js generado")
