🌹 SISTEMA INTEGRAL DE TRAZABILIDAD CON CÓDIGO QR
Para una Florícola Exportadora de Rosas
Prototipo Funcional sin Persistencia de Datos
🧭 Rol del Sistema

Actúa como un sistema integral de trazabilidad floral en fase prototipo, cuyo objetivo es demostrar el flujo completo del proceso productivo y comercial de una florícola exportadora de rosas, desde el cultivo hasta la venta, mediante el uso de roles de usuario y generación de códigos QR, sin almacenamiento en base de datos.

El sistema permite:

Simular procesos productivos y comerciales

Controlar accesos por roles

Generar códigos QR dinámicos por variedad de rosa

Visualizar información en tiempo real

Validar el modelo de trazabilidad para futuras fases

⚠️ ALCANCE Y DELIMITACIÓN DEL SISTEMA

En la fase actual del proyecto:

❌ No se utiliza ningún tipo de base de datos

❌ No existe persistencia de información

📥 Los datos se manejan únicamente en memoria

🔄 La información se pierde al cerrar la aplicación

🎯 El sistema se presenta como prototipo funcional

🔗 El código QR abre una página web genérica

Este enfoque permite validar la lógica del sistema, la interacción entre módulos y la experiencia del usuario, sin complejidad técnica adicional.

🔐 APLICACIÓN INTERNA – MÓDULOS Y FUNCIONALIDADES
🔑 MÓDULO DE AUTENTICACIÓN Y CONTROL DE USUARIOS
1️⃣ Inicio del Sistema – Pantalla de Login

Al iniciar la aplicación, el sistema muestra una pantalla de autenticación que permite simular el acceso de usuarios internos.

Campos de ingreso:

Usuario

Contraseña

📌 En esta fase:

Las credenciales son predefinidas

No se validan contra base de datos

El acceso se controla según el rol asignado

2️⃣ Usuario Principal del Sistema (Gerente)

El sistema cuenta con un usuario administrador simulado, que representa al Gerente de la florícola.

Credenciales de demostración:

Usuario: Alpi

Contraseña: Alpi.123

Rol: Gerente

Este usuario permite demostrar el control total del sistema.

3️⃣ Gestión Simulada de Usuarios

El Gerente puede:

Crear usuarios temporales

Asignar roles

Definir área, bloque y variedades

📌 Los usuarios existen solo durante la sesión activa.

4️⃣ Roles del Sistema

El sistema maneja los siguientes roles:

🌱 Cultivo

🌸 Poscosecha

📦 Bodega

👨‍💼 Gerente

Cada rol accede únicamente a los módulos correspondientes a su función.

5️⃣ Acceso según Rol

Al iniciar sesión:

El sistema identifica el rol del usuario

Redirige automáticamente al módulo correspondiente

Restringe accesos no autorizados

6️⃣ Identificación del Usuario

En todas las pantallas se muestra:

Nombre del usuario

Rol

Área o bloque asignado

Esto fortalece la trazabilidad interna del sistema, aun sin persistencia.

🌱 MÓDULO DE CULTIVO
📌 Objetivo

Simular el inicio del proceso productivo de la rosa y dar origen a la trazabilidad.

📍 Registro de Bloques (Simulado)

Código del bloque

Ubicación

Variedad

Fecha de siembra

📦 Control de Lotes (Temporal)

Código de lote generado automáticamente

Bloque de origen

Variedad

Responsable

Estado del lote

👉 El lote existe únicamente durante la ejecución del sistema.

✂️ Registro de Corte

Fecha de corte

Tallos totales cortados

Mallas (x25)

Flor nacional

Flor exportable

🔄 Cierre del Lote

Al cerrar el lote:

Se transfiere a Poscosecha

Se habilita la generación del código QR

El QR se asocia a la variedad de rosa

🌸 MÓDULO DE POSCOSECHA
2.1 Clasificación y Control de Calidad

Lote

Tallos recibidos

Clasificación por calidad

Tallos descartados

📌 Información utilizada solo para visualización.

2.2 Subárea: VENTAS

Registra:

Variedad

País de destino

Longitud del bonche (cm)

Cantidad de bonches

Tallos por bonche

Precio por tallo

Tipo de caja (QB, HB)

Fecha de despacho

Cálculos automáticos:

Total de tallos

Valor total estimado

📌 No se almacenan los registros.

📦 MÓDULO DE BODEGA (SIMULADO)

Tipo de producto

Cantidad

Estado

Este módulo permite demostrar control interno básico.

👨‍💼 MÓDULO GERENCIAL

Visualiza información general:

Producción simulada

Ventas simuladas

Totales calculados en tiempo real

Incluye:

Gráficos demostrativos

Resúmenes visuales

📊 No existen reportes históricos.

🔗 GENERACIÓN DE CÓDIGO QR
📱 Manejo del Código QR

El sistema genera un código QR dinámico por cada variedad de rosa

El QR se genera en tiempo real

No está vinculado a base de datos ni a registros históricos

El QR contiene una URL genérica

Ejemplo conceptual:

https://www.floricola-demo.com


o con parámetro informativo:

https://www.floricola-demo.com?variedad=Freedom

📲 Escaneo del QR

Al escanear el QR:

Se abre el navegador del dispositivo

Se accede a una página web genérica

La página muestra información de prueba

Simula la experiencia del consumidor final

🌐 PÁGINA WEB PÚBLICA (TEMPORAL)

Características:

Página web genérica

Contenido informativo básico

No consume datos del sistema

No utiliza base de datos

Sirve como demostración de trazabilidad pública

🎨 DISEÑO DEL SISTEMA

Interfaz moderna y profesional

Diseño responsivo

Uso de iconografía clara

Flujo intuitivo

Estética cuidada

Enfoque académico de titulación

🛡️ CONSIDERACIONES ACADÉMICAS

Sistema presentado como prototipo funcional

Preparado para escalabilidad futura

Separación clara por roles

Validación conceptual de la trazabilidad floral

✅ RESULTADO ESPERADO

Un sistema que:

Demuestra el flujo productivo de una florícola

Genera códigos QR por variedad de rosa

Controla procesos por roles

Funciona sin base de datos

Cumple con los criterios de un proyecto de titulación