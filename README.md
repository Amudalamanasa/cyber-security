# CyberShield Frontend

A modern, dark-themed cybersecurity data protection frontend dashboard built with vanilla HTML, CSS, and JavaScript.

## Features

- 🛡️ **Security Dashboard** - Real-time KPIs and threat monitoring
- 🔒 **File Encryption** - AES-256 and RSA encryption interfaces
- 🔓 **File Decryption** - Decrypt encrypted files
- ⚠️ **Threat Detection** - View and filter detected security threats
- ⚙️ **Settings** - Configure security preferences with toggle switches
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Dark theme with neon green accents

## Project Structure

```
Frontend/
├── index.html          # Dashboard page
├── encryption.html     # File encryption page
├── decryption.html     # File decryption page
├── threats.html        # Threat detection page
├── settings.html       # Settings page
├── css/
│   └── style.css      # Global styles and animations
├── js/
│   ├── app.js         # Global JavaScript utilities
│   ├── dashboard.js   # Dashboard-specific code
│   ├── encryption.js  # Encryption page logic
│   ├── decryption.js  # Decryption page logic
│   ├── threats.js     # Threats page logic
│   └── settings.js    # Settings page logic
└── data/
    └── threats.json   # Sample threat data
```

## Running Locally

### Option 1: Python HTTP Server (Recommended)

If you have Python installed:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Option 2: Node.js HTTP Server

If you have Node.js installed:

1. Install `http-server` globally:
```bash
npm install -g http-server
```

2. Run the server:
```bash
http-server -p 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Option 3: VS Code Live Server

If you're using VS Code:

1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 4: PHP Built-in Server

If you have PHP installed:

```bash
php -S localhost:8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

## Quick Start Script

For Windows (PowerShell), you can use the provided script:

```powershell
# Run this in PowerShell from the project directory
python -m http.server 8000
```

Or create a `start.bat` file:

```batch
@echo off
echo Starting CyberShield Frontend...
python -m http.server 8000
pause
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Technologies Used

- **HTML5** - Structure
- **Tailwind CSS** (via CDN) - Utility-first CSS framework
- **Vanilla JavaScript** - No frameworks or libraries
- **Lucide Icons** (via CDN) - Modern icon library

## Features Overview

### Dashboard
- Real-time security KPIs
- Threat activity charts
- Security score visualization
- Recent alerts table

### Encryption
- File upload (drag & drop)
- AES-256 and RSA encryption options
- Password-based encryption
- Download encrypted files

### Decryption
- Encrypted file upload
- Decryption with keys/passwords
- Download decrypted files

### Threats
- List of detected threats
- Filter by severity (High/Medium/Low)
- Detailed threat information
- Real-time threat data

### Settings
- Firewall toggle
- Data backup toggle
- Two-factor authentication toggle
- Auto threat detection toggle
- Email notifications toggle

## Notes

- This is a **frontend-only** demo application
- All encryption/decryption operations are simulated
- Threat data is loaded from `data/threats.json`
- Settings are stored in browser localStorage
- No backend connection required

## Deployment

This project is ready for deployment on:
- **Vercel** - Just push to GitHub and connect
- **Netlify** - Drag and drop the folder
- **GitHub Pages** - Enable in repository settings
- **Any static hosting service**

## License

This project is open source and available for educational purposes.

