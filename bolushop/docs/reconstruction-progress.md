# BoluShop — registro compartido de reconstrucción

Última actualización inicial: 2026-12-15 (AR). Rama exclusiva: `rebuild-storefront`. Directorio activo de Vercel: `bolushop/`.

## Cómo continuar
Cada ejecución de las rutinas diarias debe leer este archivo y el HEAD actual antes de trabajar, elegir el primer pendiente **seguro y accionable** del orden siguiente, implementar/validar una unidad pequeña, y actualizar este archivo con fecha/hora AR, commit, archivos, evidencia/checks, resultado y trabajo incompleto/próximo paso. Si un ítem está bloqueado por falta de decisión del usuario, credenciales, proveedor o staging, dejar constancia exacta y pasar al siguiente ítem independiente; no repetir trabajo ya verificado. Mantener actualizada la prioridad y evitar sesiones independientes por área.

## Reglas firmes
- Solo `rebuild-storefront`, y solo código/documentación bajo `bolushop/` que forme parte del root activo; nada a `main` ni producción sin aprobación expresa.
- No escribir en la base compartida, no aplicar migraciones, no hacer pedidos ni pagos reales o de sandbox compartido.
- No habilitar flags de analítica/atribución ni enviar eventos. Migraciones RLS y UTM requieren entorno de base aislado y revisión.
- No asumir si se deben pausar las compras: el usuario aún no contestó esa decisión. No cambiar la disponibilidad de compra hasta recibir respuesta; la portada de revisión no se considera bloqueo de checkout.
- Proveedor/catálogo sin confirmar: no inventar producto, precio, stock, fotos, especificaciones, reseñas, descuentos, envío o disponibilidad.
- No afirmar build, tests o QA si no hay evidencia. Vercel READY solo acredita despliegue/build de ese commit, no funcionalidad ni verificación visual.

## Cola priorizada (reevaluar en cada ejecución)
1. **Riesgos de pedidos/stock:** diseñar e implementar de forma segura un ciclo idempotente de reserva/descuento/liberación de stock ligado a estado de pago verificado; no cambiar el ciclo actual sin diseño y pruebas aisladas. Si no hay staging, escribir diseño, casos de prueba y límites, y avanzar a un pendiente seguro.
2. **Persistencia/idempotencia checkout:** evitar preferencias/órdenes duplicadas y manejar preferencia creada + fallo de persistencia; requiere diseñar clave durable y recuperación de estados ambiguos, sin migración compartida.
3. **Acciones seguras sin staging:** conectar correctamente el contacto o sustituir formulario engañoso por email funcional; corregir textos/claims no verificados, mobile/accessibility, metadatos, navegación y sitemap con cambios pequeños.
4. **Pruebas de código puras:** añadir y ejecutar tests de agregación de líneas, validaciones, SITE_URL, sanitización UTM, estado pending/paid y errores, sin recursos externos.
5. **Separación staging:** documentar/acordar configuración aislada de Supabase y Mercado Pago de prueba, URLs de callback y rollback; nunca crear/aplicar recursos en producción automáticamente.
6. **RLS y UTM:** inspeccionar políticas/grants solo en staging autorizado; revisar migraciones ahí. Mantener ambas migraciones sin aplicar y los flags apagados hasta revisión/autorización.
7. **Catálogo/landing:** avanzar el storefront producto-héroe solo después de confirmación del proveedor/usuario.
8. **Verificación final:** inspección visual autenticada cuando sea posible, build/lint/tests disponibles, deploy preview matching SHA y checklist claro de no verificado.

## Estado verificado al iniciar la cola
- HEAD de `rebuild-storefront`: `5985387c0a5fdd53f23dcb8b3eb05b9f2d89996d` (2026-12-14). Preview correspondiente figuraba READY, protegido por SSO; no se hizo inspección visual.
- Implementado en fuente activa: lookup público UUIDv4 allowlisted; validación server-side y agrupación de productos duplicados; retorno conserva carrito hasta status `paid`; guard client-side de doble envío; callback usa SITE_URL con protección preview; captura y paso de UTM bajo flags; tipo Order incluye attribution.
- Pendiente: stock se descuenta asíncronamente al crear orden pending y no de forma atómica; API crea nueva preferencia/orden en reintentos; preferencia se crea antes de persistir la orden; idempotencia server-side ausente.
- Migración RLS `20261210_secure_orders_rls.sql` sin aplicar; políticas compartidas no verificadas. Migración UTM `20261211_add_order_attribution.sql` sin aplicar. No habilitar `ORDER_ATTRIBUTION_DB_ENABLED`.
- Usuario no decidió si pausar las compras en la rama durante revisión del catálogo; no cerrar compras sin respuesta.
- Catálogo/proveedor aún sin confirmar; portada avisa revisión. El formulario de contacto parece no tener handler funcional.
- Las sesiones anteriores informaron que build local no estaba disponible; un preview anterior de HEAD `5985387` figuraba READY; no hay pruebas de compra/webhook ni staging aislado verificados.

## Registro de ejecuciones
- 2026-12-15 13:00 AR (registro de commit): implementación y actualización de progreso commit `48987618ad100ff0852ac6d5f7e7b9a043d81a4d`, basado en HEAD inicial `785a5a1506d007b819021c6664257e046f5e87cd`. La rama fue verificada sin movimiento antes de actualizarla. HEAD final de esta ejecución se confirmará al terminar este registro; los checks y límites están en la entrada de trabajo siguiente.
- 2026-12-15 13:00 AR: HEAD inicial `785a5a1506d007b819021c6664257e046f5e87cd`; revisé código actual de webhook y acciones de pedidos y no se dispone de staging aislado verificado. **Bloqueo prioridad 1:** ciclo de reserva/descuento/liberación de stock no se debe cambiar sin diseño y pruebas aisladas; no hay autorización/entorno aislado acreditado para probarlo. Pasé al siguiente pendiente seguro e independiente: corregir formulario de contacto sin handler. Cambié `bolushop/app/(shop)/contacto/page.tsx`: retiré el formulario que parecía enviar pero no tenía acción, dejé el email `mailto:` ya expuesto en la misma página y eliminé horarios/modelo de negocio no verificados y la promesa de respuesta rápida. Evidencia: inspección del código previo en `rebuild-storefront` (form sin `action` ni handler, email y mailto existentes); comprobación estática local del archivo editado (presencia del mailto y ausencia del `<form>`, de horario y de promesa de respuesta). No se ejecutaron build, lint, tests, preview ni QA visual; no son pruebas funcionales. HEAD de inicio confirmado: `785a5a1506d007b819021c6664257e046f5e87cd`. Commit conjunto de implementación y registro creado en `48987618ad100ff0852ac6d5f7e7b9a043d81a4d`; ref actualizado desde el HEAD inicial verificado. HEAD final debe verificarse luego de registrar esta evidencia. No se tocó DB, pagos, pedidos, flags ni disponibilidad de compra. Próximo ítem exacto: **prioridad 1 — diseñar e implementar de forma segura el ciclo idempotente de reserva/descuento/liberación de stock ligado a estado de pago verificado**, solo tras disponer de entorno/pruebas aisladas; si sigue bloqueado, documentar diseño y casos de prueba sin modificar el ciclo, y pasar al siguiente ítem independiente seguro.
