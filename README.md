<div align="center">

# 🚀 NEXUS CSV2JSON CONVERTER

[![Python Version](https://img.shields.io/badge/python-3.x-blue.svg)](https://www.python.org/downloads/)
[![Flask Version](https://img.shields.io/badge/Flask-3.x-lightgrey.svg)](https://flask.palletsprojects.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

*Next-Generation Data Processing Interface*

<img src="https://raw.githubusercontent.com/Soutikkk/CSV2JSON/main/static/images/screenshot.png" alt="Nexus App Interface" width="800" onerror="this.src='https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';"/>

</div>

---

## 🌌 Overview

**NEXUS** is a sleek, simple, and lightning-fast web application designed to convert your bulky CSV files into lightweight, structured JSON data. Wrapped in a stunning futuristic, Cyberpunk-inspired UI with smooth glassmorphism effects, it turns a mundane developer task into an absolute visual treat.

## ✨ Features

- **⚡ Instant Conversion**: Process CSV files instantaneously with Python's robust backend algorithms.
- **🎨 Futuristic UI/UX**: Dive into a next-gen interface featuring glass panels, neon glows, and micro-animations.
- **🖱️ Drag & Drop Functionality**: Intuitive drop zones that react to your files.
- **👁️ Live Data Preview**: Syntax-highlighted preview of your generated JSON.
- **📋 One-Click Actions**: Instantly copy the output to your clipboard or download it as a `.json` file.
- **🛡️ Secure & Local**: Files are processed in memory and never stored on the server.

## 🛠️ Technology Stack

- **Backend**: Python 3.x, Flask, `csv`, `json`
- **Frontend**: HTML5, Vanilla CSS3 (Custom Properties, Glassmorphism), Vanilla JavaScript
- **Syntax Highlighting**: Highlight.js

## 🚀 Getting Started

Follow these instructions to run the **NEXUS** system on your local machine.

### Prerequisites

Ensure you have Python 3.x installed on your system.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Soutikkk/CSV2JSON.git
   cd CSV2JSON
   ```

2. **Create a virtual environment (optional but recommended):**
   ```bash
   python -m venv .venv
   
   # Windows
   .\.venv\Scripts\activate
   
   # macOS/Linux
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the Flask server:**
   ```bash
   python app.py
   ```

2. **Access the Neural Link:**
   Open your browser and navigate to `http://127.0.0.1:5000/` to interface with the complete system.

## 💡 How It Works
1. Drag and drop any `.csv` file onto the drop-zone (or click to browse).
2. The UI instantly responds, sending the data to the Flask backend.
3. Python extracts the headers and rows, dynamically generating a JSON structure (Array of Objects).
4. The frontend renders the beautiful, formatted JSON.
5. Click **Download** or **Copy** and you're good to go!

---

<div align="center">
  <i>Developed with ❤️ for seamless data conversion and peak aesthetics.</i>
</div>
