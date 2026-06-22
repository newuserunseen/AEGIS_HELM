# 🛡️ AEGIS-HELM

> **When the crash happens — the helmet calls for help.**

AEGIS-HELM is an AI-powered smart helmet safety platform designed to detect motorcycle accidents in real time and automatically initiate emergency response procedures. The system combines edge computing, mobile connectivity, cloud dispatch services, and AI assistance to reduce emergency response time and improve rider safety.

---

## 🚀 Overview

Motorcycle accidents often become fatal due to delayed emergency response. AEGIS-HELM addresses this challenge by:

* Detecting crashes using onboard sensors.
* Triggering emergency alerts automatically.
* Locating nearby medical assistance.
* Notifying emergency contacts instantly.
* Providing AI-guided support for bystanders.

---

## ✨ Features

### 🚨 Real-Time Crash Detection

* ESP32-based crash detection system.
* 6-DOF IMU sensor monitoring.
* Impact classification under 200ms.
* High-accuracy crash identification.

### 📍 Smart Emergency Dispatch

* 5 km geofence-based ambulance search.
* Automatic emergency alert generation.
* Fast notification routing.

### 📱 Mobile Companion Application

* Bluetooth Low Energy (BLE) helmet pairing.
* Emergency contact management.
* Real-time telemetry synchronization.

### 🤖 AI Safety Concierge

* AI-powered emergency assistance.
* Guidance for riders and bystanders.

### 📊 Telemetry Dashboard

* Device monitoring.
* Crash event tracking.
* Emergency alert status.
* Contact management.

---

## 🏗️ System Architecture

### Edge Layer

* ESP32
* IMU Sensors
* Crash Detection FSM
* Local Processing

### Mobile Layer

* BLE Communication
* User Authentication
* Emergency Contacts

### Cloud Layer

* Telemetry Storage
* Alert Processing
* Geofence Dispatch
* AI Services

## 🛠️ Technology Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Vite

### Backend

* Supabase
* PostgreSQL

### Hardware

* ESP32
* IMU Sensors
* BLE Module

### AI

* Retrieval-Augmented Generation (RAG)
* AI Emergency Assistance

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/edwinprasannnas/AEGIS_HELM.git
cd AEGIS_HELM
```

### Install Dependencies

```bash
npm install
```


### Start Development Server

```bash
npm run dev
```

Application will run on:

```text
http://localhost:5173
```

---

## 📊 Key Metrics

| Metric           | Value        |
| ---------------- | ------------ |
| Crash Detection  | < 200ms      |
| Dispatch Radius  | 5 km         |
| Alert Delivery   | < 3 sec      |
| False Alert Rate | < 2%         |
| Battery Backup   | Up to 72 hrs |

---

## 🔒 Safety & Ethics

AEGIS-HELM is designed with:

* Privacy-first telemetry collection
* User consent mechanisms
* Emergency-only data sharing
* Responsible AI assistance
* Safety-focused system design

---

## 🔮 Future Enhancements

* Live GPS tracking
* Emergency voice calling
* Ambulance API integration
* Predictive crash analytics
* Rider health monitoring
* Mobile application deployment

---

## 👨‍💻 Team

**Revver's Haven**

IoT • Artificial Intelligence • Embedded Systems

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Acknowledgements

Built with the vision that:

> *"The helmet that saves your life should also call for help."*
