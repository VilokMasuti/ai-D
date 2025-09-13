🧠 Object Detection App (Next.js 15 + TensorFlow.js)
A real-time object detection app built with Next.js 15, powered by Google’s COCO-SSD model via TensorFlow.js. Designed for modern web environments with responsive UI, audio feedback, and showcase-ready visuals.

🚀 Features
• 	🎥 Real-time webcam detection using
• 	🔊 Audio plays when a person is detected, stops when they leave
• 	🧠 Smart detection logic (no overlapping or repeated sounds)
• 	💡 Responsive, modern UI with TailwindCSS
• 	⚡ Built with Next.js 15 App Router + React Server Components

📁 File Structure (Next.js 15)

├── app/
│   └── ObjectDetections/
│       └── page.tsx
├── components/
│   └── ui/
│       └── Fizz.tsx
├── utils/
│   └── render-predictions.ts
├── public/
│   └── BAVA.mp3
├── styles/
│   └── globals.css


🛠️ Installation
# Clone the repo
git clone https://github.com/your-username/object-detection-app.git
cd object-detection-app


# Install dependencies
npm install


🧠 Credits
• 	Model: COCO-SSD
• 	Framework: Next.js 15
• 	Webcam: react-webcam
• 	UI: TailwindCSS + Custom Fizz Component
