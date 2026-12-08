# Logística Integral Perú

Sistema web de gestión y consulta de envíos mediante Docker y Docker Compose.

## 1. Descripción del proyecto

El sistema permite consultar los envíos registrados por la empresa
Logística Integral Perú, visualizar sus estados y conocer la información
de cada operación logística.

El proyecto utiliza Docker para estandarizar, configurar y automatizar
el ambiente de desarrollo, evitando la instalación manual de Apache,
PHP y MySQL en cada computadora.

## 2. Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| HTML5 | Estructura de la interfaz web |
| CSS3 | Diseño y presentación visual |
| JavaScript | Lógica del frontend y peticiones HTTP |
| PHP 8.4 | Lógica del backend |
| Apache | Servidor web |
| MySQL 8.4 | Gestión de la base de datos |
| Docker | Contenerización de servicios |
| Docker Compose | Automatización del ambiente |
| Git | Control de versiones |
| GitHub | Repositorio remoto |

## 3. Arquitectura del proyecto

La aplicación utiliza dos contenedores independientes conectados
mediante una red Docker personalizada.

| Componente | Configuración |
|---|---|
| Contenedor web | web-logistica |
| Contenedor MySQL | mysql-logistica |
| Imagen personalizada | logistica-web:1.0 |
| Imagen base del servidor web | php:8.4-apache |
| Imagen de base de datos | mysql:8.4 |
| Red Docker | logistica-network |
| Volumen persistente | logistica-data |
| Base de datos | logistica_db |
| Puerto web | 8090 |
| Puerto MySQL publicado | 3308 |

## 4. Estructura del proyecto

```text
proyecto-logistica/
├── Dockerfile
├── compose.yaml
├── .dockerignore
├── .gitignore
├── .env.example
├── .env
├── README.md
├── database/
│   └── init.sql
└── www/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── envios.php
```

El archivo `.env` es de uso local y no se publica en GitHub.

## 5. Requisitos previos

- Docker Desktop en ejecución.
- Docker Compose.
- Git.
- Navegador web.

No es necesario instalar Apache, PHP ni MySQL directamente
en la computadora.

## 6. Instalación y configuración

### 6.1. Clonar el repositorio

```powershell
git clone https://github.com/EmersonL10/proyecto-logistica.git
cd proyecto-logistica
```

### 6.2. Configurar las variables de entorno

Crear el archivo `.env` a partir de la plantilla disponible.

```powershell
Copy-Item .env.example .env
```

Configurar las credenciales y los puertos correspondientes
dentro del archivo `.env`.

### 6.3. Construir y levantar el ambiente

```powershell
docker compose up -d --build
```

Este comando construye la imagen personalizada y levanta
los servicios definidos en el archivo `compose.yaml`.

### 6.4. Verificar los contenedores

```powershell
docker compose ps
```

Los servicios web y MySQL deben encontrarse en ejecución.

## 7. Direcciones de acceso

| Servicio | Dirección |
|---|---|
| Aplicación web | http://localhost:8090 |
| Consulta JSON | http://localhost:8090/envios.php |
| MySQL | 127.0.0.1:3308 |

### Conexión mediante MySQL Workbench

| Parámetro | Valor |
|---|---|
| Connection Name | Logistica Docker |
| Hostname | 127.0.0.1 |
| Port | 3308 |
| Username | developer |
| Password | Configurada en el archivo .env |
| Database | logistica_db |

MySQL Workbench es una herramienta opcional para administrar
y consultar la base de datos.

## 8. Comandos de administración

| Comando | Descripción |
|---|---|
| `docker compose up -d` | Levantar los servicios |
| `docker compose up -d --build` | Construir imágenes y levantar servicios |
| `docker compose down` | Eliminar contenedores y redes de Compose |
| `docker compose ps` | Consultar el estado de los servicios |
| `docker compose logs` | Consultar los registros de ejecución |
| `docker images` | Listar las imágenes Docker |
| `docker volume ls` | Listar los volúmenes Docker |
| `docker network ls` | Listar las redes Docker |

## 9. Inicialización de la base de datos

El archivo `database/init.sql` permite crear automáticamente
la tabla `envios` e insertar los diez registros iniciales
durante la primera inicialización de MySQL con un volumen vacío.

No se requiere ejecutar manualmente las sentencias SQL
para preparar el ambiente inicial.

## 10. Almacenamiento y persistencia

### 10.1. Bind Mount

El directorio local `www/` se encuentra vinculado al directorio
`/var/www/html` del contenedor web.

Esto permite modificar el código fuente y visualizar los cambios
sin reconstruir la imagen Docker.

### 10.2. Volumen nombrado

El volumen `logistica-data` conserva los registros de MySQL
incluso cuando los contenedores son eliminados y recreados.

Para eliminar los contenedores conservando los datos:

```powershell
docker compose down
```

Para eliminar los contenedores y los volúmenes administrados
por Compose:

```powershell
docker compose down -v
```

> **Advertencia:** el comando `docker compose down -v`
> puede eliminar permanentemente los registros almacenados
> en el volumen de MySQL.

## 11. Seguridad y buenas prácticas

- Uso de variables de entorno para las credenciales.
- Exclusión del archivo `.env` mediante `.gitignore`.
- Uso de `.dockerignore` para excluir archivos innecesarios.
- Separación de responsabilidades entre frontend y backend.
- Manejo de errores en PHP y JavaScript.
- Comunicación interna mediante una red Docker personalizada.
- Persistencia de información mediante volúmenes nombrados.

## 12. Control de versiones

El proyecto utiliza Git y GitHub para gestionar los cambios
del código fuente.

| Rama | Propósito |
|---|---|
| main | Versión estable del proyecto |
| develop | Desarrollo y mejoras |

## 13. Información académica

- **Curso:** Herramientas de Desarrollo.
- **Carrera:** Ingeniería de Sistemas e Informática.
- **Evaluación:** Evaluación final.
- **Proyecto:** Implementación y automatización de ambientes
  de desarrollo mediante Docker.