# viablEE · Balanza financiera
Módulo académico de René Carrillo García. Un educador puede comparar la postura de un grupo antes y después de un taller. La escala va de −100 (despilfarro) a +100 (acumulación excesiva). Los cinco alias Demo son ficticios. Esta demostración abierta utiliza únicamente alias de prueba.

## Ejecutar
Con Docker y Docker Compose, desde esta carpeta ejecuta `docker compose up --build`. Abre http://localhost:3000. MySQL guarda los registros en un volumen. Las credenciales incluidas en Compose son para uso local.

## Demostrar
Guarda −60 para Lince21 al inicio y −10 al cierre. Recarga la página y localiza ambos valores. Cambia el valor de cierre y comprueba que se actualiza la misma fila. Para ver los datos directamente ejecuta `docker compose exec mysql mysql -utaller -p viablee` e introduce la contraseña local de compose.yaml. Consulta `SELECT * FROM respuestas WHERE alias='Lince21';`.

## Implementación
Express sirve el HTML y dos rutas REST. POST /api/talleres/1/respuestas recibe alias, momento y posicion. GET /api/talleres/1/resultados obtiene la comparación por alias. mysql2 ejecuta consultas parametrizadas. La llave primaria compuesta identifica cada respuesta y una llave foránea la vincula al taller.

## Despliegue
En un proyecto nuevo de Railway crea MySQL y un servicio para este código. Configura MYSQL_URL en el servicio web con la referencia privada del servicio MySQL. El Dockerfile arranca Express, que usa PORT y crea las tablas al iniciar. Genera un dominio para el servicio web. Verifica el guardado y la consulta desde la liga pública.
