# 🛡️ Detection-Rules

[← Blue Team](../README.md) · [Inicio](../../README.md)

Reglas de detección propias para un SOC de laboratorio, escritas en **[Sigma](https://github.com/SigmaHQ/sigma)**, mapeadas a **MITRE ATT&CK** y convertidas a **Splunk (SPL)** y **Wazuh**.

Cada regla se prueba lanzando la técnica real en mi laboratorio (Kali → Windows/Linux con Sysmon) y comprobando que la alerta salta.

![Sigma](https://img.shields.io/badge/Sigma-reglas-blue) ![Splunk](https://img.shields.io/badge/Splunk-SPL-green) ![Wazuh](https://img.shields.io/badge/Wazuh-XML-informational) ![MITRE ATT&CK](https://img.shields.io/badge/MITRE-ATT%26CK-red)

---

## 📋 Reglas

| # | Regla | Táctica | Técnica | Nivel | Fuente de logs |
|---|-------|---------|---------|-------|----------------|
| 1 | [PowerShell con comando codificado](sigma/windows/proc_creation_win_powershell_encoded_command.yml) | Execution | [T1059.001](https://attack.mitre.org/techniques/T1059/001/) | Medio | Sysmon EID 1 |
| 2 | [Descarga con certutil](sigma/windows/proc_creation_win_certutil_download.yml) | Command and Control | [T1105](https://attack.mitre.org/techniques/T1105/) | Alto | Sysmon EID 1 |
| 3 | [Tarea programada sospechosa](sigma/windows/proc_creation_win_schtasks_suspicious_create.yml) | Persistence | [T1053.005](https://attack.mitre.org/techniques/T1053/005/) | Medio | Sysmon EID 1 |
| 4 | [Acceso a la memoria de LSASS](sigma/windows/proc_access_win_lsass_memory_access.yml) | Credential Access | [T1003.001](https://attack.mitre.org/techniques/T1003/001/) | Alto | Sysmon EID 10 |
| 5 | [Instalación de servicio sospechoso](sigma/windows/win_system_susp_service_installation.yml) | Persistence | [T1543.003](https://attack.mitre.org/techniques/T1543/003/) | Alto | System EID 7045 |
| 6 | [Fuerza bruta SSH](sigma/linux/lnx_sshd_failed_password.yml) | Credential Access | [T1110.001](https://attack.mitre.org/techniques/T1110/001/) | Alto | sshd / auth.log |

## 📁 Estructura

```
Detection-Rules/
├── sigma/            # Reglas fuente en formato Sigma
│   ├── windows/
│   └── linux/
├── splunk/           # Búsquedas SPL generadas con sigma-cli
├── wazuh/            # Reglas personalizadas de Wazuh (XML)
├── docs/testing.md   # Cómo reproducir cada técnica y resultados
└── (CI en /.github/workflows/detection-rules-sigma.yml)
```

## 🚀 Uso

### Sigma → Splunk

```bash
pip install sigma-cli pysigma-backend-splunk pysigma-pipeline-sysmon
sigma check sigma/
sigma convert -t splunk -p sysmon -p splunk_windows sigma/windows/<regla>.yml
```

Las búsquedas de `splunk/` usan `source="WinEventLog:Microsoft-Windows-Sysmon/Operational"`. Añade delante tu índice (p. ej. `index=sysmon`) según tu configuración.

### Wazuh

```bash
sudo cp wazuh/detection_rules.xml /var/ossec/etc/rules/
sudo systemctl restart wazuh-manager
sudo /var/ossec/bin/wazuh-logtest   # pega un evento para probar la regla
```

IDs usados: `100100-100199`.

## 🧪 Pruebas

Ver **[docs/testing.md](docs/testing.md)**: comandos para reproducir cada técnica en el laboratorio y tabla de resultados.

## 🗺️ Próximas reglas

- [ ] Borrado de logs de eventos (T1070.001)
- [ ] Creación de usuario local y alta en Administradores (T1136.001 / T1098)
- [ ] Ejecución desde rutas sospechosas con mshta / rundll32 (T1218)
- [ ] Clave Run del registro para persistencia (T1547.001)
- [ ] Reverse shell en Linux (T1059.004)

## ⚠️ Aviso

Proyecto educativo. Las reglas están pensadas para un laboratorio y pueden necesitar ajustes (filtros de falsos positivos) antes de usarse en producción. Los comandos de prueba deben ejecutarse **solo en sistemas propios**.

---

Autor: **W4lterSec**
