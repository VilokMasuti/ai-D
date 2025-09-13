let audioInstance = null;
let personPreviouslyDetected = false;

export const renderPredictions = (predictions, ctx) => {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  const font = "16px sans-serif";
  ctx.font = font;
  ctx.textBaseline = "top";

  let personDetectedThisFrame = false;

  predictions.forEach((prediction) => {
    const [x, y, width, height] = prediction.bbox;
    const isPerson = prediction.class === "person";

    if (isPerson) personDetectedThisFrame = true;

    ctx.strokeStyle = isPerson ? "#FF0000" : "#00FFFF";
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, width, height);

    ctx.fillStyle = `rgba(255, 0, 0, ${isPerson ? 0.2 : 0})`;
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = isPerson ? "#FF0000" : "#00FFFF";
    const textWidth = ctx.measureText(prediction.class).width;
    const textHeight = parseInt(font, 10);
    ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

    ctx.fillStyle = "#000000";
    ctx.fillText(prediction.class, x, y);
  });

  // 🎯 Audio control logic
  if (personDetectedThisFrame && !personPreviouslyDetected) {
    // Person just entered — start audio
    audioInstance = new Audio("/BAVA.mp3");
    audioInstance.loop = true; // Optional: loop while person is present
    audioInstance.play().catch(() => {});
  }

  if (!personDetectedThisFrame && personPreviouslyDetected) {
    // Person just left — stop audio
    if (audioInstance && !audioInstance.paused) {
      audioInstance.pause();
      audioInstance.currentTime = 0;
    }
  }

  personPreviouslyDetected = personDetectedThisFrame;
};
