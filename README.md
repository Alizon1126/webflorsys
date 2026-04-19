# FLORSYS - Sistema Web de Florícola con Trazabilidad QR

## 🌹 Descripción

Página web institucional profesional para FLORSYS, florícola ecuatoriana especializada en la exportación de rosas premium. Incluye un innovador sistema de trazabilidad mediante códigos QR.

**Proyecto de Titulación**: "Sistema de Trazabilidad Inteligente y Sostenible con Códigos QR para la Exportación de Rosas Ecuatorianas"

## ✨ Características

- 🎨 **Diseño moderno** con colores vibrantes inspirados en rosas
- 📱 **Totalmente responsive** (móvil, tablet, desktop)
- 🔍 **Sistema de trazabilidad QR** completo
- 🌱 **Enfoque en sostenibilidad** y transparencia
- ⚡ **Animaciones suaves** y efectos interactivos
- ♿ **Accesible** y optimizado para SEO

## 📂 Estructura del Proyecto

```
web/
├── index.html              # Página principal
├── traceability.html       # Sistema de trazabilidad QR
├── styles.css              # Estilos y diseño
├── script.js               # Interactividad
├── images/                 # Imágenes del sitio
│   ├── hero_roses_ecuador_*.png
│   ├── about_greenhouse_*.png
│   ├── red_rose_variety_*.png
│   ├── pink_rose_variety_*.png
│   ├── coral_rose_variety_*.png
│   └── white_rose_variety_*.png
└── favicon.png             # Icono del sitio
```

## 🚀 Cómo Usar

### Método 1: Abrir Directamente

1. Navega a la carpeta `web/`
2. Haz doble clic en `index.html`
3. Se abrirá en tu navegador predeterminado

### Método 2: Servidor Local (Recomendado)

**Con Python:**
```bash
cd web
python -m http.server 8000
```

**Con Node.js:**
```bash
cd web
npx serve
```

Luego abre: `http://localhost:8000`

### Método 3: Flutter

```bash
flutter run -d chrome
```

## 🔍 Sistema de Trazabilidad QR

### URLs de Prueba

1. **Lote Freedom (Roja)**:
   ```
   traceability.html?lote=LOTE-2026-001
   ```

2. **Lote Sweet Avalanche (Rosada)**:
   ```
   traceability.html?lote=LOTE-2026-002
   ```

3. **Lote Free Spirit (Coral)**:
   ```
   traceability.html?lote=LOTE-2026-003
   ```

### Generar Códigos QR

Para producción, genera códigos QR que apunten a:
```
https://tudominio.com/traceability.html?lote=CODIGO_LOTE
```

Herramientas recomendadas:
- [QR Code Generator](https://www.qr-code-generator.com/)
- [QRCode Monkey](https://www.qrcode-monkey.com/)

## 📱 Secciones del Sitio

### Página Principal (index.html)

1. **Inicio (Hero)**
   - Presentación impactante
   - Estadísticas clave
   - Llamados a la acción

2. **Quiénes Somos**
   - Historia de la empresa
   - Misión y visión
   - Valores y certificaciones

3. **Nuestros Productos**
   - Galería de 6 variedades de rosas
   - Descripción de cada variedad
   - Características de calidad

4. **Proceso de Calidad**
   - 6 etapas del proceso
   - Desde cultivo hasta exportación
   - Controles de calidad

5. **Contáctanos**
   - Formulario de contacto
   - Información de la empresa
   - Redes sociales

### Página de Trazabilidad (traceability.html)

- **Información del Lote**: Código, variedad, fecha, origen
- **Timeline de Procesos**: Viaje completo de la rosa
- **Prácticas Sostenibles**: Certificaciones y compromisos
- **Consejos de Cuidado**: Tips para el consumidor

## 🎨 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Grid, Flexbox, Gradientes, Animaciones
- **JavaScript ES6+**: Interactividad, validaciones
- **Google Fonts**: Playfair Display, Inter

## ✅ Funcionalidades Implementadas

- ✅ Navegación suave entre secciones
- ✅ Menú responsive con hamburguesa
- ✅ Formulario con validación
- ✅ Animaciones al scroll
- ✅ Efectos hover interactivos
- ✅ Sistema de notificaciones
- ✅ Trazabilidad con parámetros URL
- ✅ Contadores animados
- ✅ Diseño mobile-first

## 📊 Paleta de Colores

```css
/* Rojos y Rosas - Inspirados en flores */
--color-rose-red: #DC143C
--color-rose-pink: #FF69B4
--color-rose-coral: #FF6B6B
--color-rose-magenta: #E63E6D

/* Verdes - Naturaleza y sostenibilidad */
--color-leaf-green: #2E7D32
--color-stem-green: #388E3C

/* Acentos */
--color-gold: #FFD700
--color-amber: #FFC107
```

## 🌐 Despliegue Recomendado

### Hosting Estático (Sin backend)
- [Netlify](https://www.netlify.com/) - Gratis, fácil
- [Vercel](https://vercel.com/) - Excelente para static sites
- [GitHub Pages](https://pages.github.com/) - Gratis con repositorio

### Con Backend (Node.js, PHP, Python)
- [Heroku](https://www.heroku.com/)
- [DigitalOcean](https://www.digitalocean.com/)
- [AWS Lightsail](https://aws.amazon.com/lightsail/)

## 📝 Próximos Pasos (Producción)

1. **Backend**:
   - Crear API REST para lotes
   - Base de datos (MongoDB/PostgreSQL)
   - Autenticación para administración

2. **Optimización**:
   - Minificar CSS/JS
   - Comprimir imágenes
   - Implementar CDN

3. **Funcionalidades**:
   - Panel de administración
   - Generador automático de QR
   - Sistema de envío de emails

## 📄 Licencia

Proyecto académico - Proyecto de Titulación  
Todos los derechos reservados &copy; 2026 FLORSYS

## 👨‍💻 Desarrollo

**Tipo**: Proyecto de Titulación  
**Fecha**: Enero 2026  
**Tecnologías**: HTML5, CSS3, JavaScript  
**Estado**: ✅ Completado

---

## 🆘 Soporte

Para preguntas o soporte:
- 📧 Email: info@florsys.com.ec
- 📞 Teléfono: +593 2 236-1234
- 💬 WhatsApp: +593 98 765-4321

---

**¡Gracias por usar FLORSYS!** 🌹
