
async function cargarEnvios() {

    const mensaje = document.getElementById("mensaje");

    try {

        // Consultar el backend mediante HTTP
        const respuesta = await fetch("envios.php");

        // Verificar la respuesta HTTP
        if (!respuesta.ok) {
            throw new Error("Error al consultar los envíos");
        }

        // Convertir la respuesta JSON
        const envios = await respuesta.json();

        const tabla = document.getElementById("tabla-envios");

        tabla.innerHTML = "";
        mensaje.textContent = "";

        let entregados = 0;
        let transito = 0;
        let pendientes = 0;

        // Recorrer los registros
        envios.forEach(envio => {

            const fila = document.createElement("tr");

            const datos = [
                envio.id,
                envio.codigo,
                envio.cliente,
                envio.origen,
                envio.destino,
                envio.peso,
                envio.costo,
                envio.estado,
                envio.fecha_envio
            ];

            // Crear las celdas de cada fila
            datos.forEach((dato, indice) => {

                const celda = document.createElement("td");

                if (indice === 7) {

                    const estado = document.createElement("span");

                    estado.textContent = dato;
                    estado.classList.add("estado");

                    if (dato === "Entregado") {
                        estado.classList.add("estado-entregado");
                    } else if (dato === "En tránsito") {
                        estado.classList.add("estado-transito");
                    } else if (dato === "Pendiente") {
                        estado.classList.add("estado-pendiente");
                    }

                    celda.appendChild(estado);

                } else {
                    celda.textContent = dato;
                }

                fila.appendChild(celda);

            });

            tabla.appendChild(fila);

            // Contabilizar los estados
            if (envio.estado === "Entregado") {
                entregados++;
            } else if (envio.estado === "En tránsito") {
                transito++;
            } else if (envio.estado === "Pendiente") {
                pendientes++;
            }

        });

        // Actualizar los indicadores
        document.getElementById("total").textContent =
            envios.length;

        document.getElementById("entregados").textContent =
            entregados;

        document.getElementById("transito").textContent =
            transito;

        document.getElementById("pendientes").textContent =
            pendientes;

    } catch (error) {

        mensaje.textContent =
            "No se pudieron cargar los envíos.";

        console.error(error);

    }

}

cargarEnvios();
