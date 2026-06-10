# 🎵 audio-relay

Stream audio from your PC browser to your phone over WiFi in real-time using WebRTC.

## What is audio-relay?

`audio-relay` is a lightweight web application that enables **seamless audio streaming** from your PC to your phone over a local WiFi network. Perfect for:

- 🎧 Listening to music from your PC on your phone speakers
- 🎤 Streaming podcast or audio from browser tabs to any device
- 🔊 Sharing audio during presentations or meetings
- 📱 Broadcasting audio to multiple devices simultaneously

The app uses **WebRTC (Real-Time Communication)** for peer-to-peer audio streaming with ultra-low latency and automatic device detection.

## Features

✅ **Real-time Audio Streaming** - WebRTC peer-to-peer connection with <100ms latency  
✅ **Phone Detection** - Shows connected device info (platform, screen resolution, timestamp)  
✅ **Local Network** - Works on WiFi without requiring internet  
✅ **Simple UI** - One-click streaming with visual feedback  
✅ **Cross-browser** - Works on Chrome, Firefox, Brave, and Safari  
✅ **Auto-reconnection** - Keep-alive pings prevent accidental disconnects  
✅ **ICE Candidate Pooling** - Faster connection establishment  

## Requirements

- **Node.js** v14 or higher
- **npm** (Node Package Manager)
- **PC and phone on same WiFi network**
- Modern web browser (Chrome, Firefox, Safari, Brave)

## Installation

### 1. Clone or download the project
```bash
cd audio-relay
```

### 2. Install dependencies
```bash
npm install
```

## Usage

### Start the server locally
```bash
npm start
```

You'll see:
```
✓ Server started

  PC (broadcaster) → http://localhost:3000/broadcast.html
  Phone (receiver) → http://192.168.1.8:3000/receive.html
```

Note the phone's IP address displayed.

### Install and run as a CLI tool
If you want to run the server from the command line globally, install the package with npm:

```bash
npm install -g .
```

Then start the app with:

```bash
audio-relay
```

Or use npx without installing globally:

```bash
npx .
```

This makes the project behave like a command-line tool while still serving the same browser-based UI.

## Publish as an npm CLI package

To publish this project as a CLI package:

1. Choose a unique package name in `package.json`.
2. Log in to npm:
   ```bash
   npm login
   ```
3. Publish:
   ```bash
   npm publish --access public
   ```

Once published, users can install globally with:

```bash
npm install -g audio-relay
```

And run it with:

```bash
audio-relay
```

### Step 2: On your PC (Broadcaster)
1. Open `http://localhost:3000/broadcast.html` in your browser
2. **Start playing audio** in the same browser tab (Spotify, YouTube, etc.)
3. Click **"Share Tab Audio"**
4. In the dialog:
   - Select your **current browser tab**
   - ✅ **CHECK "Share audio" checkbox** (very important!)
   - Click "Share"
5. A preview player will show the captured audio

### Step 3: On your phone (Receiver)
1. Open `http://192.168.1.8:3000/receive.html` (replace IP if different)
2. Tap **"Connect & Listen"**
3. Wait for the phone to connect (~2 seconds)
4. **Audio will start playing!** 🎵

### Troubleshooting

**No audio heard?**
- Make sure "Share audio" checkbox is checked when selecting the tab
- Verify PC and phone are on the same WiFi network
- Check browser console (F12) for error messages
- Try Firefox if Chrome/Brave don't work

**Connection keeps dropping?**
- Move closer to the WiFi router
- Restart the server: `npm start`
- Refresh both pages

## Project Structure

```
audio-relay/
├── server.js                 # Express + WebSocket server
├── package.json             # Dependencies
├── public/
│   ├── broadcast.html       # PC streaming interface
│   └── receive.html         # Phone listening interface
└── README.md               # This file
```

## How It Works

### Architecture

```
PC Browser (Broadcaster)
    ↓ getDisplayMedia() captures tab audio
    ↓ WebRTC creates SDP offer
    ↓ 
WebSocket Server (Signaling)
    ↓ Relays offer/answer & ICE candidates
    ↓
Phone Browser (Receiver)
    ↓ Creates SDP answer
    ↓ Receives audio stream via RTC DataChannel
    ↓ Plays audio via <audio> element
```

### Technologies Used

- **WebRTC** - Peer-to-peer audio streaming
- **WebSocket** - Signaling protocol (offer/answer/ICE exchange)
- **Express.js** - Web server
- **Node.js** - Runtime

## Future Improvements

### Sound Quality & Performance
- 🎚️ **Equalizer** - Adjust bass, treble, and audio frequencies on phone
- 📊 **Audio Codec Selection** - Choose between HD and low-bandwidth modes
- 🔊 **Volume Normalization** - Consistent volume levels across devices
- 🎛️ **Real-time Audio Effects** - Reverb, echo, compression

### Features
- 📱 **Multiple Receivers** - Stream to multiple phones simultaneously
- 📊 **Connection Stats Dashboard** - View latency, jitter, packet loss
- 🎵 **Playlist Support** - Queue multiple files for continuous streaming
- 🔐 **Authentication** - Password protection for streams
- 💾 **Recording** - Save streamed audio locally on phone
- 🎙️ **Microphone Input** - Stream from PC mic instead of tab audio

### User Experience
- 🎨 **Improved UI** - Dark/light theme toggle, mobile optimization
- 🌍 **Multi-language Support** - Localization (Spanish, French, etc.)
- 📲 **Mobile App** - Native iOS/Android apps (React Native/Flutter)
- 🔔 **Notifications** - Connection status alerts
- 🖼️ **Album Art Display** - Show currently playing track on phone

### Technical
- 🔒 **Encryption** - End-to-end encrypted streaming
- ☁️ **Cloud Relay** - Support for remote connections (outside WiFi)
- 📈 **Scalability** - Support for 50+ concurrent receivers
- 📝 **Logging** - Detailed debug logs and analytics
- 🧪 **Unit Tests** - Comprehensive test coverage

## Configuration

### Server Port
To change the default port (3000), edit `server.js`:
```javascript
const PORT = 3000; // Change this value
```

### STUN Servers
To use different STUN servers, modify the ICE configuration in HTML files:
```javascript
const ICE = { 
  iceServers: [
    { urls: 'stun:your-stun-server.com' }
  ]
};
```

## Network Requirements

- **Same WiFi Network** - PC and phone must be connected to the same WiFi
- **Firewall** - Port 3000 must be accessible on your network
- **Bandwidth** - ~500 Kbps minimum for audio streaming

## License

This project is licensed under the **MIT License** - see below for details.

### MIT License

```
MIT License

Copyright (c) 2026 Echo Bird Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Contributing

Contributions are welcome! Feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests
- Improve documentation

## Support

For issues, feature requests, or questions:
1. Check the troubleshooting section above
2. Check browser console for error messages (F12)
3. Open an issue on GitHub (if applicable)

## Acknowledgments

Built with ❤️ using WebRTC and Node.js

---

**Happy streaming!** 🎵🔊
