# Smart Battery Guardian — Early-Warning Battery Safety for Budget EVs

**Smart India Hackathon (SIH) 2026 | Problem Statement ID: SIH26220 | Theme: Smart Vehicles | Category: Hardware**
**Team Quantix (Team ID: 118880)**

**Demo video:** https://drive.google.com/file/d/1RxhRKoA9EQolYUxPEWGiB-PZ869lD9xu/view?usp=sharing
**Idea presentation:** https://canva.link/3awgqfd07mkdsak

## Team
1. Shravani Nitin Talekar (Team Leader)
2. Krisha Udayaprakash Poojari
3. Rachna Muthukumar
4. Shreya Deepak Ranjane
5. Nandini Santosh Pilane
6. Pavitra Manoj Warrier

Department of Artificial Intelligence and Data Science, SIES Graduate School of Technology, Navi Mumbai.

## Problem
Electric two- and three-wheelers are becoming increasingly common, but budget e-2W/3W run on a basic Battery Management System (BMS) that only provides an emergency cut-off. Battery problems such as overheating, abnormal voltage fluctuations and unusual charging behaviour can develop without giving the driver enough warning. There is no trend tracking, no early warning and no moisture detection, while tightening AIS-156 Phase 2 safety norms make this gap urgent.

## Solution
Smart Battery Guardian is a low-cost, independent retrofit monitoring module that works **alongside** the vehicle's existing BMS (not replacing it). An ESP32 collects sensor readings, processes them and coordinates the alerts.

**Four parameters are monitored:**
- Battery temperature (DS18B20)
- Battery voltage (voltage sensor module)
- Charging current (ACS712)
- Compartment humidity (DHT11)

**How it works**
1. The sensors feed the ESP32, which evaluates the readings against predefined safety thresholds.
2. Readings and the battery condition (Safe / Warning / Danger) are shown on a 0.96-inch OLED display.
3. When a threshold is crossed, the ESP32 updates the system status and sounds the buzzer for an immediate local alert, with no mobile app needed.
4. A SIM800L GSM module (connected to the ESP32 over serial) is the channel for SMS/voice alerts to the driver, including regional languages.
5. The monitoring dashboard (Firebase-backed React app) shows a vehicle's status changing between Safe, Warning and Danger, with alert events and the driver SMS log, so owners and fleet operators can monitor batteries remotely.

**Current firmware thresholds** (see `hardware/smart_battery_guardian/smart_battery_guardian.ino`)
| Condition | Status |
|---|---|
| Temperature ≥ 50 °C | DANGER (rapid buzzer alarm) |
| Temperature ≥ 40 °C, or humidity ≥ 80 % | WARNING (periodic beep) |
| Otherwise | SAFE (buzzer off) |

Charging current is measured and displayed; it is not yet used as a safety threshold.

**Planned enhancements**
- Trend-based analysis (comparing live signals with recent charge cycles instead of fixed thresholds).
- Independent solar-powered operation: an external solar panel with a charging controller and backup battery, so the module runs independently of the vehicle's main battery, including during overnight parking.
- Fleet-wide analytics, batch-defect detection and second-life routing of weak batteries.

## Screenshots and diagrams
| Circuit diagram | System architecture |
|---|---|
| ![Circuit](docs/circuit-diagram.jpg) | ![Architecture](docs/system-architecture.jpg) |

| Hardware prototype | Serial monitor output |
|---|---|
| ![Prototype](docs/prototype-hardware.jpeg) | ![Serial](docs/serial-monitor.jpeg) |

| Dashboard | Driver SMS alert log (English / Hindi) |
|---|---|
| ![Dashboard](docs/dashboard.jpg) | ![SMS](docs/sms-alert-log.jpg) |

## Repository contents
- **Software (dashboard):** React + TypeScript + Vite project in `src/` and `public/`.
- **Hardware:** [`hardware/`](hardware/) — ESP32 firmware, components and pin connections.
- **Images:** `docs/`.

## Tech stack
**Hardware:** ESP32, DS18B20, DHT11, ACS712, voltage sensor module (0–25 V), SIM800L GSM module, 0.96" OLED display, buzzer, 18650 backup cell.
**Software:** Arduino IDE (C/C++), React, TypeScript, Vite, Firebase.

## Run the dashboard locally
```bash
git clone https://github.com/shravanitalekar2020-cmyk/newevproject.git
cd newevproject
npm install
npm run dev
```
If the dashboard uses Firebase, create a `.env` file with your own Firebase keys. Never commit real keys.

## Status
Working hardware prototype and dashboard. Developed for the Smart India Hackathon 2026: demonstrated in the Internal Smart India Hackathon at SIES GST (20 August 2026) and submitted on the official SIH 2026 portal; the national result is awaited.

## Hackathon alignment
UN SDG 7 (Affordable and Clean Energy), SDG 9 (Industry, Innovation and Infrastructure) and SDG 11 (Sustainable Cities and Communities).

## License
Built for educational and hackathon purposes.
