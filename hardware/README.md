# Hardware — Smart Battery Guardian

An ESP32-based module that watches a battery pack alongside the existing BMS.

## Components
| Component | Purpose |
|---|---|
| ESP32 | Main controller |
| DS18B20 | Battery casing temperature |
| DHT11 / DHT22 | Compartment humidity (and temperature) |
| ACS712 | Charging current |
| Voltage divider | Battery voltage (ADC) |
| SIM800L | GSM SMS/voice alerts |
| 0.96" OLED (I2C) | Local status display |
| Buzzer | Local audible warning |
| RGB LED | Local status indicator |
| DC-DC buck converter | 12–72 V to 5 V supply |
| TP4056 + 18650 cell | Independent backup power |
| Solar panel (optional, v2 in the circuit diagram) | Trickle-charges the backup cell |

## Pin connections (from the circuit diagram)
| Signal | ESP32 connection |
|---|---|
| DS18B20 | 1-Wire, GPIO 4 |
| DHT11 / DHT22 | Digital, GPIO 15 |
| Battery voltage divider | ADC, GPIO 34 |
| OLED | I2C (SDA/SCL) |
| Buzzer | GPIO 27 |
| RGB LED | GPIO 26 |
| SIM800L | UART (TX/RX) |
| ACS712 | Current sensing on the charging line |

See `docs/circuit-diagram.jpg` for the full diagram.

## What the prototype does
- Detects the sensors at start-up and prints live readings of battery temperature, humidity, voltage and charging current on the serial monitor.
- Reports a status of SAFE or WARNING and switches the buzzer OFF or BEEP accordingly.
- Shows the status on the OLED.
- Sends data to the Firebase dashboard and SMS alerts to the driver.

## Firmware
Written in the Arduino IDE (C/C++) for the ESP32. Add the `.ino` file in this folder. Replace any Wi-Fi name, password or Firebase key with placeholders such as `YOUR_WIFI_NAME` before uploading.
