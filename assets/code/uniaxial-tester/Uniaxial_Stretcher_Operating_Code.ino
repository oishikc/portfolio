#include <Arduino.h>
#include "HX711.h"
#include <Stepper.h>

// ------------------ HARDWARE SETUP ------------------
const int LOADCELL_DOUT_PIN = 2;
const int LOADCELL_SCK_PIN  = 3;
HX711 scale;

// Stepper wiring for 28BYJ-48
const int stepsPerRevolution = 2048;
Stepper myStepper(stepsPerRevolution, 8, 10, 9, 11);

// ------------------ PARAMETERS ------------------
const unsigned long weightReadInterval = 200; // ms
const unsigned long stepInterval = 50;        // ms
const int motorStepsToMove = 512;             // total forward steps
const int motorSpeedRPM    = 7;               // stepper rpm
const int stepsPerLoop     = 5;               // step increment

// ------------------ MECHANICAL GEOMETRY ------------------
const float gearDiameter_mm = 15.0;
const float gearCircumference_mm = PI * gearDiameter_mm;
const float mmPerStep_default = gearCircumference_mm / (float)stepsPerRevolution;

// ------------------ STATE VARIABLES ------------------
unsigned long lastWeightReadTime = 0;
unsigned long lastStepTime = 0;
unsigned long startTime = 0; // <-- new variable to mark when test begins
unsigned int stepsMoved = 0;
bool testStarted = false;
bool testComplete = false;

// ------------------ FUNCTIONS ------------------

// Average 10 readings from the HX711 and return weight in grams
float getAverageWeight_g() {
  const int numReadings = 10;
  float total = 0.0;
  for (int i = 0; i < numReadings; i++) {
    total += scale.get_units(1);
  }
  return total / numReadings;
}

// Wait for user to press Enter in Serial Monitor
void waitForEnter() {
  Serial.println(F("Press ENTER in Serial Monitor to begin test..."));
  while (true) {
    if (Serial.available()) {
      char c = Serial.read();
      if (c == '\n' || c == '\r') {
        break;
      }
    }
  }
}

void setup() {
  Serial.begin(57600);
  delay(200);

  scale.begin(LOADCELL_DOUT_PIN, LOADCELL_SCK_PIN);
  scale.set_scale(420.5545); // calibration factor for grams

  Serial.println(F("Taring load cell..."));
  scale.tare();
  Serial.println(F("Tare complete.\n"));

  myStepper.setSpeed(motorSpeedRPM);

  // Output header
  Serial.println("Time_ms\tElongation_mm\tForce_g");

  // Wait for user to start test
  waitForEnter();

  Serial.println(F("Taring load cell before starting test..."));
  scale.tare();
  Serial.println(F("Tare complete. Beginning test.\n"));
  delay(1000);

  // Mark start time
  startTime = millis();
  testStarted = true;
}

void loop() {
  unsigned long now = millis();

  if (testStarted && !testComplete) {
    unsigned long elapsedTime = now - startTime; // <-- elapsed since test began

    // Periodic weight read
    if (elapsedTime - lastWeightReadTime >= weightReadInterval) {
      if (scale.is_ready()) {
        float weight_g = getAverageWeight_g();
        float elongation_mm = stepsMoved * mmPerStep_default;

        // Print elapsed time, elongation, and force
        Serial.print(elapsedTime);
        Serial.print('\t');
        Serial.print(elongation_mm, 5);
        Serial.print('\t');
        Serial.println(weight_g, 5);
      }
      lastWeightReadTime = elapsedTime;
    }

    // Stepper forward movement
    if (stepsMoved < motorStepsToMove && (elapsedTime - lastStepTime >= stepInterval)) {
      int stepsRemaining = motorStepsToMove - stepsMoved;
      int stepsThisMove = (stepsRemaining < stepsPerLoop) ? stepsRemaining : stepsPerLoop;

      myStepper.step(-stepsThisMove);
      stepsMoved += stepsThisMove;
      lastStepTime = elapsedTime;
    }

    // Once forward motion completes
    if (stepsMoved >= motorStepsToMove) {
      Serial.println(F("\nTest complete. Returning to start position..."));
      delay(1000);
      myStepper.step(motorStepsToMove); // Move back to start
      Serial.println(F("Stepper returned to start. Test finished.\n"));
      testComplete = true;
    }
  }
}
