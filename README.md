🌐 **[Ver Nebula en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/nebula/Nebula-Writeup.html)** · 🌐 **[Ver Echo en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/echo/Echo-Writeup.html)** · 🌐 **[Ver Judiciary en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/judiciary/Judiciary-Writeup.html)** · 🌐 **[Ver Baby en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/baby/Baby-Writeup.html)** · 🌐 **[Ver BitB en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/bitb/BitB-Writeup.html)** · **[Ver Government en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/government/Government-Writeup.html)** · **[Ver DC02 en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/dc02/DC02-Writeup.html)** · **[Ver Banner en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/banner/Banner-Writeup.html)** · **[Ver Earth en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/vulnhub/earth/Earth-Writeup.html)** · **[Ver Aegis en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/aegis/Aegis-Writeup.html)** · **[Ver MadLabs en formato visual](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/madlabs/MadLabs-Writeup.html)**


# W4lterSec · Cybersecurity Labs


Laboratorios y writeups de ciberseguridad organizados por especialidad.


| Área | Contenido | Acceso |
| --- | --- | --- |
| 🔴 Red Team | Máquinas, reconocimiento, explotación y escalada de privilegios | [Explorar Red Team](red-team/README.md) |
| 🔵 Blue Team | Análisis de logs, detección, respuesta a incidentes y análisis forense | [Explorar Blue Team](blue-team/README.md) |


## Última máquina completada


**[Nebula · HackMyVM](https://w4ltersec.github.io/cybersecurity-labs/red-team/hackmyvm/nebula/Nebula-Writeup.html)** — Linux / Debian · IDOR multi-tenant, extracción mediante oráculo regex ciego, acceso SSH y escalada por /etc/passwd escribible.

`guest → IDOR → regex oracle → nebula (SSH) → /etc/passwd → root`

## Organización


```text
red-team/
  README.md
  vulnhub/
    earth/
      README.md
      Earth-Writeup.html
  hackmyvm/
    nebula/
      Nebula-Writeup.html
    echo/
      Echo-Writeup.html
    judiciary/
      Judiciary-Writeup.html
    bitb/
      BitB-Writeup.html
    government/
      README.md
      Government-Writeup.html
    dc02/
      README.md
      DC02-Writeup.html
    banner/
      README.md
      Banner-Writeup.html
    aegis/
      README.md
      Aegis-Writeup.html
      aegis-completada.png
    madlabs/
      README.md
      MadLabs-Writeup.html
blue-team/
  README.md
```


Cada laboratorio cuenta con su propia carpeta. Los writeups en Markdown se pueden leer directamente en GitHub; las versiones visuales se abren directamente desde los enlaces publicados.


Los ejercicios documentados se realizan en entornos de laboratorio autorizados. Las flags y credenciales que aparecen en los writeups pertenecen a las máquinas de prácticas.
