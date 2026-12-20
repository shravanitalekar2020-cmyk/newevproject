// =====================================================
// SMART BATTERY GUARDIAN - ESP32 FIRMWARE
// Early-warning battery safety module for budget EVs
//
// Monitors: battery temperature, humidity, battery
// voltage and charging current.
// Local alerts: 0.96" OLED display and buzzer.
//
// Libraries required (Arduino Library Manager):
//   Adafruit GFX Library, Adafruit SSD1306,
//   OneWire, DallasTemperature, DHT sensor library
// Board: ESP32 Dev Module | Serial baud rate: 115200
// =====================================================

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <DHT.h>

// =====================================================
// DS18B20 TEMPERATURE SENSOR
// =====================================================

#define ONE_WIRE_BUS 4

OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

// =====================================================
// DHT11 HUMIDITY SENSOR
// =====================================================

#define DHT_PIN 16
#define DHT_TYPE DHT11

DHT dht(DHT_PIN, DHT_TYPE);

// =====================================================
// OLED DISPLAY
// =====================================================

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64

#define OLED_SDA 21
#define OLED_SCL 22
#define OLED_ADDRESS 0x3C

Adafruit_SSD1306 display(
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  &Wire,
  -1
);

// =====================================================
// BUZZER
// =====================================================

#define BUZZER_PIN 17

// =====================================================
// ACS712 CURRENT SENSOR
// =====================================================

#define ACS712_PIN 34

// VOLTAGE SENSOR
#define VOLTAGE_SENSOR_PIN 35

// ACS712 is powered from 5V.
// Zero-current output is approximately half the supply,
// normally around 2.5V.
//
// IMPORTANT:
// Choose the correct sensitivity for your actual ACS712
// variant:
//
// 5A  = 185 mV/A
// 20A = 100 mV/A
// 30A = 66 mV/A
//
// Start with 5A only if your actual module is the 5A version.

#define ACS712_SENSITIVITY 0.185

// Number of samples used for averaging
#define ACS_SAMPLES 100
float acsZeroVoltage = 0.0;

// =====================================================
// READ ACS712
// =====================================================

float readACS712Voltage() {

  long total = 0;

  for (int i = 0; i < ACS_SAMPLES; i++) {

    total += analogRead(ACS712_PIN);

    delayMicroseconds(200);
  }

  float averageADC = total / (float)ACS_SAMPLES;

  // ESP32 ADC attenuation = approximately 0-3.3V range
  float voltage = (averageADC / 4095.0) * 3.3;

  return voltage;
}

// =====================================================
// READ BATTERY VOLTAGE
// =====================================================

float readBatteryVoltage() {

  long totalMilliVolts = 0;

  for (int i = 0; i < 50; i++) {

    totalMilliVolts +=
      analogReadMilliVolts(VOLTAGE_SENSOR_PIN);

    delayMicroseconds(500);
  }

  float sensorOutputVoltage =
    (totalMilliVolts / 50.0) / 1000.0;

  // Common 0-25V voltage sensor module:
  // Input voltage is approximately 5 times
  // the voltage at the S output.

  float batteryVoltage =
    sensorOutputVoltage * 5.0;

  return batteryVoltage;
}

// =====================================================
// SETUP
// =====================================================

void setup() {

  Serial.begin(115200);
  delay(1000);

  Serial.println();
  Serial.println("================================");
  Serial.println("     SMART BATTERY GUARDIAN");
  Serial.println("================================");

  // -------------------------------
  // Start DS18B20
  // -------------------------------

  sensors.begin();

  if (sensors.getDeviceCount() > 0) {

    Serial.println("DS18B20 detected.");

  } else {

    Serial.println("ERROR: DS18B20 not detected!");
  }

  // -------------------------------
  // Start DHT11
  // -------------------------------

  dht.begin();

  Serial.println("DHT11 started.");

  // -------------------------------
  // Start buzzer
  // -------------------------------

  pinMode(BUZZER_PIN, OUTPUT);

  digitalWrite(BUZZER_PIN, LOW);

  Serial.println("Buzzer ready.");

  // -------------------------------
  // Start ACS712
  // -------------------------------

  pinMode(ACS712_PIN, INPUT);

  analogSetPinAttenuation(
    ACS712_PIN,
    ADC_11db
  );

  Serial.println("ACS712 started.");

  // =================================
  // ACS712 ZERO-CURRENT CALIBRATION
  // =================================

  // Make sure NO current is flowing
  // through the ACS712 current terminals.

  delay(1000);

  long totalADC = 0;

  for (int i = 0; i < 500; i++) {

    totalADC += analogRead(ACS712_PIN);

    delayMicroseconds(500);
  }

  float averageADC = totalADC / 500.0;

  // Convert ADC reading to voltage
  // This is the voltage AFTER the 10k + 10k divider.

  acsZeroVoltage =
    (averageADC / 4095.0) * 3.3;

  Serial.print("ACS712 Zero Voltage: ");
  Serial.print(acsZeroVoltage, 3);
  Serial.println(" V");

  Serial.println("ACS712 calibrated.");

  // =================================
  // VOLTAGE SENSOR SETUP
  // =================================

  pinMode(VOLTAGE_SENSOR_PIN, INPUT);

  analogSetPinAttenuation(
    VOLTAGE_SENSOR_PIN,
    ADC_11db
  );

  Serial.println("Voltage sensor started.");

  // -------------------------------
  // Start I2C
  // -------------------------------

  Wire.begin(OLED_SDA, OLED_SCL);

  // -------------------------------
  // Start OLED
  // -------------------------------

  if (!display.begin(
        SSD1306_SWITCHCAPVCC,
        OLED_ADDRESS)) {

    Serial.println("ERROR: OLED initialization failed!");

    while (true) {
      delay(1000);
    }
  }

  Serial.println("OLED detected at address 0x3C.");

  // -------------------------------
  // Startup screen
  // -------------------------------

  display.clearDisplay();

  display.setTextColor(SSD1306_WHITE);

  display.setTextSize(1);

  display.setCursor(20, 5);
  display.println("SMART BATTERY");

  display.setCursor(35, 20);
  display.println("GUARDIAN");

  display.setCursor(25, 40);
  display.println("Starting...");

  display.display();

  delay(2000);
}

// =====================================================
// MAIN LOOP
// =====================================================

void loop() {

  // ===================================================
  // READ DS18B20
  // ===================================================

  sensors.requestTemperatures();

  float tempC = sensors.getTempCByIndex(0);

  // ===================================================
  // READ DHT11
  // ===================================================

  float humidity = dht.readHumidity();

  // ===================================================
  // READ VOLTAGE SENSOR
  // ===================================================

  float batteryVoltage = readBatteryVoltage();

  // ===================================================
  // READ ACS712 - WITH TWO 10K RESISTORS
  // ===================================================

  float acsVoltage = readACS712Voltage();

  // Two 10k resistors:
  // Divider ratio = 0.5

  float dividerRatio = 0.5;

  // Use 0.185 only if your sensor is
  // confirmed to be the ACS712 5A version.

  float sensitivity = 0.185;

  // Sensitivity after the voltage divider

  float effectiveSensitivity =
    sensitivity * dividerRatio;

  // Calculate current using calibrated
  // zero-current voltage

  float currentA =
    (acsVoltage - acsZeroVoltage)
    / effectiveSensitivity;

  // Remove small noise

  if (abs(currentA) < 0.15) {
    currentA = 0.0;
  }

  // ===================================================
  // SERIAL MONITOR
  // ===================================================

  Serial.println("--------------------------------");

  // Temperature

  if (tempC == DEVICE_DISCONNECTED_C) {

    Serial.println("ERROR: DS18B20 disconnected!");

  } else {

    Serial.print("Battery Temperature: ");
    Serial.print(tempC, 2);
    Serial.println(" C");
  }

  // Humidity

  if (isnan(humidity)) {

    Serial.println("ERROR: DHT11 reading failed!");

  } else {

    Serial.print("Humidity: ");
    Serial.print(humidity, 1);
    Serial.println(" %");
  }

  // Voltage sensor

  Serial.print("Battery Voltage: ");
  Serial.print(batteryVoltage, 2);
  Serial.println(" V");

  // ACS712

  Serial.print("ACS712 Output Voltage: ");
  Serial.print(acsVoltage, 3);
  Serial.println(" V");

  Serial.print("Charging Current: ");
  Serial.print(currentA, 2);
  Serial.println(" A");

  // ===================================================
  // DETERMINE STATUS
  // ===================================================

  bool danger = false;
  bool warning = false;

  // ---------------------------------------------------
  // TEMPERATURE
  // ---------------------------------------------------

  if (tempC != DEVICE_DISCONNECTED_C) {

    if (tempC >= 50.0) {

      danger = true;

    } else if (tempC >= 40.0) {

      warning = true;
    }
  }

  // ---------------------------------------------------
  // HUMIDITY
  // ---------------------------------------------------

  if (!isnan(humidity)) {

    if (humidity >= 80.0) {

      warning = true;
    }
  }

  // ---------------------------------------------------
  // CURRENT
  // ---------------------------------------------------

  // Current is displayed but is NOT yet used as a
  // safety threshold. The ACS712 must be calibrated first.

  // ===================================================
  // BUZZER CONTROL
  // ===================================================

  if (danger) {

    Serial.println("STATUS: DANGER");
    Serial.println("BUZZER: RAPID ALARM");

    digitalWrite(BUZZER_PIN, HIGH);

    delay(300);

    digitalWrite(BUZZER_PIN, LOW);

    delay(300);

  } else if (warning) {

    Serial.println("STATUS: WARNING");
    Serial.println("BUZZER: BEEP");

    digitalWrite(BUZZER_PIN, HIGH);

    delay(200);

    digitalWrite(BUZZER_PIN, LOW);

    delay(1800);

  } else {

    Serial.println("STATUS: SAFE");
    Serial.println("BUZZER: OFF");

    digitalWrite(BUZZER_PIN, LOW);

    delay(2000);
  }

  // ===================================================
  // OLED DISPLAY
  // ===================================================

  display.clearDisplay();

  display.setTextColor(SSD1306_WHITE);

  // -------------------------------
  // TITLE
  // -------------------------------

  display.setTextSize(1);

  display.setCursor(15, 0);
  display.println("SMART BATTERY");

  display.setCursor(35, 11);
  display.println("GUARDIAN");

  display.drawLine(
    0,
    22,
    127,
    22,
    SSD1306_WHITE
  );

  // -------------------------------
  // TEMPERATURE
  // -------------------------------

  display.setCursor(0, 27);
  display.println("Temp:");

  display.setCursor(70, 27);

  if (tempC == DEVICE_DISCONNECTED_C) {

    display.println("ERROR");

  } else {

    display.print(tempC, 1);
    display.println(" C");
  }

  // -------------------------------
  // HUMIDITY
  // -------------------------------

  display.setCursor(0, 39);
  display.println("Humidity:");

  display.setCursor(70, 39);

  if (isnan(humidity)) {

    display.println("ERROR");

  } else {

    display.print(humidity, 0);
    display.println(" %");
  }

  // -------------------------------
  // CURRENT
  // -------------------------------

  display.setCursor(0, 50);
  display.println("Current:");

  display.setCursor(70, 50);

  display.print(currentA, 1);
  display.println(" A");

  display.display();
}
