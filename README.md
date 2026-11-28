# ReBuild AI - Disaster Damage Assessment & Recovery Planning System

> **AI-Powered Disaster Decision Support Platform** for Citizens, Emergency Responders, and Disaster Management Authorities. Built for National-Level Hackathons.

---

## 🌟 Features Overview

- **Multimodal AI Damage Assessment**: Upload disaster photos + text context; Google Gemini AI evaluates damage type, severity, confidence, risk index, and safety instructions.
- **Innovative Resource Recommendation Engine**: Recommends appropriate response teams (NDRF, SDRF, PWD, Electricity Board, Fire Service), estimated workers, heavy machinery/vehicles, and equipment required.
- **Authority Dashboard**: Real-time admin control portal with multi-criteria filtering (Priority, Disaster Type, Status, District) and quick dispatch actions.
- **Incident Lifecycle Management**: Full timeline tracking (Pending → Assigned → In Progress → Resolved), officer notes, and official PDF report generation.
- **Interactive Analytics Suite**: Comprehensive Chart.js visualizations (Severity distribution, Disaster types, Response time trends, District risk matrix).
- **Emergency SOS & Directory**: One-touch SOS alert trigger and instant contacts for NDRF, State Emergency Operation Centers, and Municipal units.
- **Live Gemini API Key Tester**: Seamlessly configure or test custom Google Gemini API keys in the Settings page, with smart fallback support for live presentations.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18.x or higher)
- npm (v9.x or higher)

### Installation Steps

1. **Clone / Open Project Directory**:
   ```bash
   cd C:\Users\ANUSHA\.gemini\antigravity\scratch\rebuild-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your Google Gemini API Key in `.env`:
   ```env
   GEMINI_API_KEY=AIzaSy...
   ```
   *(Note: If no API key is set, ReBuild AI automatically uses smart synthetic analysis so your hackathon demo never fails!)*

4. **Launch the Application**:
   ```bash
   npm start
   ```

5. **Access in Browser**:
   Open [http://localhost:3000](http://localhost:3000)

---

## 📱 Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Glassmorphism Design System), Modern Vanilla JavaScript (SPA Hash Router)
- **Backend**: Node.js, Express.js, Multer
- **AI Integration**: `@google/genai` (Google Gemini 2.5 Flash / 1.5 Flash Multimodal)
- **Visualization**: Chart.js
- **Icons & Typography**: Font Awesome 6, Google Fonts (Poppins & Inter)

---

## 📄 License
MIT License - ReBuild AI Hackathon Team 2026.
