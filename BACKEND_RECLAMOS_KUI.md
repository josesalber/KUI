# Libro de Reclamaciones: backend pendiente

`libro-reclamaciones.html` envía hoy la hoja por correo desde el equipo del consumidor.
Para cumplir con el reglamento del Libro de Reclamaciones se necesita:

## `POST /api/public/reclamos`

- Público, con CORS para `https://kuiweb.com` y límite de solicitudes por IP.
- Cuerpo JSON: nombre, tipoDoc, numDoc, email, telefono, domicilio, apoderado, bien, monto, descripcion, tipo, detalle, pedido, fecha.
- Validar los campos obligatorios en el servidor.
- Asignar número correlativo (ejemplo: `000001-2026`) y fecha del servidor.
- Guardar la hoja como mínimo 2 años.
- Enviar copia al correo del consumidor y a edukui.peru@gmail.com.
- Responder `{ "numero": "000001-2026" }`.

## Operación

- Responder cada hoja en un máximo de 15 días hábiles.
- Permitir registrar la respuesta y su fecha.

## Activación

Poner la URL en la constante `RECLAMOS_ENDPOINT` de `libro-reclamaciones.html`.
