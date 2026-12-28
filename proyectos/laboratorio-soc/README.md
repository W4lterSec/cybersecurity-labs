# W4lterSec · Laboratorio SOC

**Del evento a la investigación**

**Laboratorio SOC de W4lterSec · Kali Linux → T-Pot / Cowrie → Wazuh → DFIR-IRIS**

Una demostración de cómo una sesión SSH controlada se convierte en telemetría, alertas y decisiones de investigación. El proyecto documenta la correlación por IP, usuario y sesión, el cierre de alertas de comandos y la asociación de las alertas relevantes a un caso.

![Correlación entre Wazuh y T-Pot](assets/images/02-correlacion.jpg)

> **Proyecto personal y controlado.** Actividad de prueba realizada en infraestructura propia, con fines de aprendizaje, detección y respuesta.

## Ver la demostración

La portada contiene dos reproductores, capítulos para saltar a los momentos importantes, el análisis del ejercicio y una galería de evidencias.

- **[Ver el proyecto y reproducir los vídeos](https://w4ltersec.github.io/cybersecurity-labs/proyectos/laboratorio-soc/)** — portada con reproducción integrada y capítulos.
- **[Vídeo 1 · Prueba desde Kali](assets/videos/01-prueba-kali.mp4)** — 00:59.
- **[Vídeo 2 · Investigación SOC](assets/videos/02-investigacion-soc.mp4)** — 06:51.
- **[Análisis y cronología](ANALISIS.md)** — hechos observados, decisiones y límites de la evidencia.

La portada se sirve con GitHub Pages. Los dos vídeos, las capturas y la documentación forman parte de este mismo repositorio.

## Qué demuestra

```mermaid
flowchart LR
    K["Kali Linux\nSesión SSH de prueba"] --> C["T-Pot / Cowrie\nSesión, comandos y archivo"]
    C --> W["Wazuh\nDetección y correlación"]
    W --> I["DFIR-IRIS\nTriage y asociación a caso"]
    I --> A["4 alertas cerradas"]
    I --> B["3 alertas asociadas\nInvestigación pendiente"]
```

| Etapa | Evidencia visible |
|---|---|
| Generación | Kali Linux, IP de salida `159.26.107.28`, usuario `soc-lab`, destino SSH `194.163.182.66`. |
| Captura | Cowrie registra la sesión `c76262eeb192`, los comandos y un evento de archivo con SHA-256. |
| Detección | Wazuh devuelve ocho eventos para la IP: siete de Cowrie y uno informativo de Suricata. |
| Investigación | IRIS muestra alertas de la misma IP y actividad. |
| Decisión | Cuatro alertas cerradas como `True Positive without impact`; tres asociadas a un caso. |

El ejercicio demuestra el funcionamiento del flujo de telemetría y triage. La interacción SSH ocurre en el honeypot; el vídeo no acredita un compromiso del sistema anfitrión ni un cierre definitivo del caso.

## Recorrido de los vídeos

| Vídeo | Momento | Contenido |
|---|---|---|
| Kali | 00:00–00:12 | Distribución e IP de salida. |
| Kali | 00:12–00:24 | Conexión SSH con el usuario de prueba. |
| Kali | 00:24–00:39 | `pwd`, `ls` y `whoami`. |
| Kali | 00:39–00:59 | Entrada de simulación y salida de la sesión. |
| SOC | 00:40 | Consulta de la IP en Wazuh. |
| SOC | 01:20 | Correlación con T-Pot y revisión de ocho eventos. |
| SOC | 02:00 | Detalles del archivo y contenido del evento. |
| SOC | 02:15–02:55 | Consultas de reputación de la IP. |
| SOC | 03:05–03:55 | Revisión de alertas en IRIS. |
| SOC | 04:00–05:10 | Cierre de alertas de comandos. |
| SOC | 05:20–06:35 | Nota de escalado y asociación a un caso. |
| SOC | 06:40 | Estado final de las alertas. |

Los capítulos señalan momentos orientativos de la grabación, no tiempos de los eventos originales.

## Evidencias

| Correlación | Registro original |
|---|---|
| ![T-Pot y Wazuh](assets/images/02-correlacion.jpg) | ![Detalle de la evidencia](assets/images/03-evidencia.jpg) |

| Escalado | Resultado del triage |
|---|---|
| ![Nota en IRIS](assets/images/04-escalado.jpg) | ![Estado de las alertas](assets/images/05-triage.jpg) |

## Alcance del material

- Laboratorio propio y actividad de prueba controlada.
- Los dos vídeos completos se incluyen en copias optimizadas sin pista de audio. Los originales se conservan fuera del paquete.
- La ruta `/tmp/rootkit-simulado-soc-04.sh` corresponde al marcador del ejercicio. Su nombre no demuestra que exista un rootkit.
- Se observa una entrada de comandos con redirección y un evento de archivo; la ejecución del archivo no queda acreditada.
- Las consultas OSINT observadas se refieren a reputación de la IP. No equivalen a analizar el contenido del archivo.
- El cierre de alertas y el cierre de un caso son decisiones distintas. El vídeo mantiene pendiente la investigación avanzada.
- Este repositorio documenta la demostración; la configuración desplegable de los servidores y el código de integración no se han aportado en este material.

## Organización

Este proyecto forma parte de **[Proyectos](../README.md)** en el portfolio de ciberseguridad de W4lterSec.

```text
proyectos/laboratorio-soc/
├── README.md
├── ANALISIS.md
├── index.html
├── assets/
│   ├── style.css
│   ├── app.js
│   ├── images/
│   └── videos/
└── evidencias/media.json
```

**Autor:** [W4lterSec](https://github.com/W4lterSec).

Referencias: [T-Pot](https://github.com/telekom-security/tpotce), [Wazuh](https://documentation.wazuh.com/current/), [gestión de alertas en IRIS](https://docs.dfir-iris.org/latest/operations/alerts/).
