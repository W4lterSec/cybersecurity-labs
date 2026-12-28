# Análisis de la demostración SOC

## Resultado observado

Las grabaciones permiten correlacionar una sesión SSH controlada desde Kali con su captura en Cowrie, su detección en Wazuh y la gestión de las alertas en IRIS. La revisión es visual: no se dispone del archivo capturado, una exportación completa de los eventos ni las configuraciones del servidor. No se ha valorado el sonido de las grabaciones.

Las fechas que se muestran en este análisis proceden de las pantallas grabadas. No se toman como fecha actual ni se mezclan con la investigación SSH del 16 de diciembre contra el agente `000`.

## Identificadores correlacionados

| Campo | Valor observado |
|---|---|
| IP de salida en Kali | `159.26.107.28` |
| Destino SSH | `194.163.182.66` |
| Cuenta del ejercicio | `soc-lab` |
| Agente del honeypot | `001`, `tpot-contabo` |
| Manager | `vmi3641064` |
| Sesión Cowrie | `c76262eeb192` |
| Archivo de simulación | `/tmp/rootkit-simulado-soc-04.sh` |
| Fecha visible de los eventos | 28/12/2026 |

Esta IP termina en `.28`; no se debe sustituir por `.77`, `.96` ni por la IP de pruebas de grabaciones anteriores.

## Cronología de la telemetría

Tiempos tal como aparecen en la interfaz de Wazuh. Los registros originales pueden expresar sus marcas de tiempo en UTC; una exportación debe conservar el desfase horario de cada campo.

| Hora visible | Evento | Lectura |
|---|---|---|
| 21:24:27.570 | Suricata / banner SSH | Alerta informativa asociada al flujo SSH. |
| 21:24:31.227 | `cowrie.login.success` | Autenticación aceptada por Cowrie para `soc-lab`. |
| 21:24:57.272 | `cowrie.command.input`, `pwd` | Consulta del directorio de trabajo emulado. |
| 21:24:59.583 | `cowrie.command.input`, `ls` | Listado del entorno emulado. |
| 21:25:03.507 | `cowrie.command.input`, `whoami` | Consulta del usuario emulado. |
| 21:25:17.439 | `cowrie.command.input`, entrada de simulación | Cadena con `echo`, una redirección y referencias al archivo de prueba. |
| 21:25:21.204 | `cowrie.command.input`, `exit` | Salida de la sesión. |
| 21:25:21.239 | `cowrie.session.file_download` | Cowrie registra un artefacto con SHA-256 y una ruta de almacenamiento. |

Son ocho registros visibles, no ocho autenticaciones ni ocho ataques independientes. El contador del mapa de T-Pot usa otro criterio y no se suma a los resultados de Wazuh.

## Detecciones y decisión observada

| Regla | Descripción visible | Nivel Wazuh |
|---|---|---|
| `100110` | Acceso aceptado en el honeypot | 7 |
| `100113` | Comando en el honeypot | 6 |
| `100114` | Transferencia/registro de archivo en el honeypot | 8 |

En IRIS, las alertas de `pwd`, `ls`, `whoami` y `exit` aparecen cerradas con la resolución `True Positive without impact`. Esto describe la decisión registrada por el analista para esas alertas, no un análisis forense completo del host.

Las alertas del acceso, la entrada de simulación y el archivo quedan en estado `Merged`, vinculadas al caso mostrado como `#1 - Initial Demo`. Se observa una nota de escalado que solicita reconstruir la sesión, examinar el archivo y evaluar el impacto. No se observa un cierre definitivo de ese caso.

## Enriquecimiento y sus límites

Durante el vídeo se consultan servicios de reputación. A los 02:25 se ve una ficha de **IP** en VirusTotal, con información resumida y una etiqueta `Suspicious` en un proveedor. A los 02:40 Shodan muestra ausencia de información para la IP.

Los resultados son una instantánea del momento grabado y pueden usar información histórica. La reputación de una IP, especialmente una IP de salida compartida/VPN, no atribuye la actividad a una persona ni prueba la naturaleza del archivo. No se realizó una nueva consulta OSINT durante esta revisión.

La nota escrita en IRIS menciona una «URL consultada», pero la pantalla revisada muestra una IP. Para el informe público se utiliza la descripción precisa de lo observado.

## Qué queda acreditado

1. La cuenta y la IP mostradas en Kali coinciden con la actividad capturada por Cowrie.
2. Wazuh recibe eventos de la misma sesión y los clasifica con reglas diferenciadas.
3. IRIS contiene alertas correspondientes y permite documentar el triage.
4. Se distinguen alertas cerradas y alertas incorporadas a una investigación.

## Qué queda pendiente

- Obtener y analizar el artefacto original; verificar de forma independiente su SHA-256.
- Determinar el efecto real de la cadena completa de comandos. La cadena registrada no acredita por sí sola que `cat` u otro programa se haya ejecutado como un comando separado.
- Verificar ejecución, persistencia o impacto con registros adicionales si se quiere ampliar el ejercicio.
- Completar la investigación avanzada y documentar el cierre del caso.
- Limpiar las notas duplicadas y diferenciar este ejercicio de los casos anteriores mezclados en `Initial Demo`.

## Presentación recomendada

**Título:** «W4lterSec · Laboratorio SOC».

**Subtítulo:** «Del evento a la investigación».

**Descripción:** «Laboratorio SOC con Kali, T-Pot/Cowrie, Wazuh y DFIR-IRIS. Correlación de una sesión SSH, análisis de eventos, triage de alertas y escalado documentado».

El valor del proyecto está en la trazabilidad y la justificación de las decisiones. La presentación utiliza los términos «simulación», «honeypot», «evento de archivo» y «caso pendiente» de acuerdo con la evidencia disponible.
