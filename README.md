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
Budget electric two- and three-wheelers (e-2W/3W) run on a basic Battery Management System (BMS) that only provides an emergency cut-off. There is no trend tracking, no early warning and no moisture detection. This leaves battery fire and thermal-runaway risk unmonitored, allows silent damage from overcharge and deep-discharge cycles, and gives owners and fleets no early warning. Tightening AIS-156 Phase 2 safety norms make this gap urgent.

## Solution
Smart Battery Guardian is a low-cost retrofit module that clips onto the existing battery pack as an independent watchdog **alongside** the BMS (not replacing it), with zero rewiring.

- **Multi-signal sensing:** battery temperature, voltage, charging current and compartment humidity.
- **Trend-based early warning:** compares live signals with recent charge cycles instead of fixed thresholds, and reports Safe / Warning / Danger.
- **Independent power:** a backup cell trickle-charged through a TP4056 charger, so the device does not draw from the vehicle battery.
- **Local alerts:** OLED display, buzzer and RGB LED, with no phone or internet needed.
- **Remote alerts:** SMS/voice alerts in the driver's language through a SIM800L GSM module.
- **Cloud dashboard:** Firebase-backed React dashboard for live readings, alert history, fleet view, batch-defect detection and second-life routing.

## Screenshots and diagrams
| Circuit diagram | System architecture |
|---|---|
| ![Circuit](docs/circuit-diagram.jpg) | ![Architecture](docs/system-architecture.jpg) |

| Hardware prototype | Serial monitor output |
|---|---|
| ![Prototype](docs/prototype-hardware.jpg) | ![Serial](docs/serial-monitor.jpg) |

| Dashboard | Driver SMS alert log (English / Hindi) |
|---|---|
| ![Dashboard](docs/dashboard.jpg) | ![SMS](docs/sms-alert-log.jpg) |

## Repository contents
- **Software (dashboard):** React + TypeScript + Vite project in `src/` and `public/`.
- **Hardware:** see [`hardware/`](hardware/) for the ESP32 firmware, components and pin connections.
- **Images:** `docs/`.

## Tech stack
**Hardware:** ESP32, DS18B20, DHT11/DHT22, ACS712, voltage divider, SIM800L, 0.96" OLED, buzzer, RGB LED, TP4056, 18650 backup cell, DC-DC buck converter.
**Software:** Arduino IDE (C/C++), React, TypeScript, Vite, Firebase.

## Run the dashboard locally
```bash
git clone https://github.com/shravanitalekar2020-cmyk/evproject.git
cd evproject
npm install
npm run dev
```
If the dashboard uses Firebase, create a `.env` file with your own Firebase keys. Never commit real keys.

## Status
Working prototype demonstrated in the Internal Smart India Hackathon 2026 at SIES GST (20 August 2026). The idea was submitted on the official SIH 2026 portal; the national result is awaited.

## Hackathon alignment
UN SDG 7 (Affordable and Clean Energy), SDG 9 (Industry, Innovation and Infrastructure) and SDG 11 (Sustainable Cities and Communities).

## License
Built for educational and hackathon purposes.
