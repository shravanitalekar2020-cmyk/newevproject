# Hardware — Smart Battery Guardian

An ESP32-based monitoring module that watches a battery pack alongside the existing BMS.

## Components (prototype)
| Component | Purpose |
|---|---|
| ESP32 Dev Module | Main controller |
| DS18B20 (waterproof probe) | Battery temperature |
| DHT11 | Compartment humidity |
| ACS712 current sensor | Charging current |
| Voltage sensor module (0–25 V) | Battery voltage |
| SIM800L GSM module | SMS/voice alert channel (serial connection to the ESP32) |
| 0.96" OLED display (I2C) | Local readings and status |
| Buzzer | Local audible alert |
| 18650 cell + holder | Battery under test / backup power |
| 10 kΩ resistors | Divider for the ACS712 output (0.5 ratio) |

The circuit diagram (`docs/circuit-diagram.jpg`) shows the complete design, which also includes a DC-DC buck converter, a TP4056 charger, an RGB LED and an optional solar panel for the planned solar-powered version.

## Pin connections (as used in the firmware)
| Signal | ESP32 pin |
|---|---|
| DS18B20 (1-Wire) | GPIO 4 |
| DHT11 data | GPIO 16 |
| OLED SDA / SCL (address 0x3C) | GPIO 21 / GPIO 22 |
| Buzzer | GPIO 17 |
| ACS712 output (through 10 kΩ + 10 kΩ divider) | GPIO 34 (ADC) |
| Voltage sensor output | GPIO 35 (ADC) |
| SIM800L | UART (TX/RX) |

## Firmware
File: [`smart_battery_guardian/smart_battery_guardian.ino`](smart_battery_guardian/smart_battery_guardian.ino)

**Arduino IDE setup**
1. Install the ESP32 board package and select **ESP32 Dev Module**.
2. Install these libraries from the Library Manager: Adafruit GFX Library, Adafruit SSD1306, OneWire, DallasTemperature, DHT sensor library.
3. Upload the sketch and open the Serial Monitor at **115200 baud**.

**What the firmware does**
- On start-up it detects the sensors, calibrates the ACS712 at zero current and shows a start screen on the OLED.
- Every cycle it reads temperature, humidity, battery voltage and charging current, prints them on the serial monitor and shows temperature, humidity and current on the OLED.
- It sets the status and drives the buzzer:

| Condition | Status | Buzzer |
|---|---|---|
| Temperature ≥ 50 °C | DANGER | Rapid alarm |
| Temperature ≥ 40 °C, or humidity ≥ 80 % | WARNING | Beep |
| Otherwise | SAFE | Off |

Charging current is displayed but not yet used as a safety threshold. Make sure the ACS712 variant matches the sensitivity set in the code (185 mV/A for the 5 A version).

## Example serial monitor output
```
Battery Temperature: 30.69 C
Humidity: 57.9 %
Battery Voltage: 3.86 V
ACS712 Output Voltage: 0.671 V
Charging Current: 0.00 A
STATUS: SAFE
BUZZER: OFF
```
