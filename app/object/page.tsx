"use client";

import { load as cocoSSDLoad } from "@tensorflow-models/coco-ssd";
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-backend-webgl";
import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import Fizz from "../Components/ui/Fizz";
import { renderPredictions } from "../utils/render-predictions";

const ObjectDetections = () => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const runCoco = async () => {
      setIsLoading(true);
      await tf.setBackend("webgl");
      await tf.ready();
      const net = await cocoSSDLoad();
      setIsLoading(false);

      const detect = async () => {
        const video = webcamRef.current?.video;
        const canvas = canvasRef.current;
        if (video && canvas && video.readyState === 4) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const predictions = await net.detect(video);
          const ctx = canvas.getContext("2d");
          if (ctx) renderPredictions(predictions, ctx);
        }
      };

      const interval = setInterval(detect, 100);
      return () => clearInterval(interval);
    };

    runCoco();
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-black text-white flex items-center justify-center px-4">
      {/* Fullscreen Fizz Loader */}
      {isLoading ? (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Fizz
            baseIntensity={0.18}
            hoverIntensity={0.5}
            enableHover={true}
            fontSize="clamp(2rem, 8vw, 8rem)"
            fontWeight={900}
            fontFamily="inherit"
            color="#fff"
          >
            AIIIIIIIIIIIIIII
          </Fizz>
        </div>
      ) : (
        <div className="relative z-20 w-[90vw] max-w-[720px] h-[60vh] sm:h-[70vh] rounded-2xl overflow-hidden shadow-2xl border border-neutral-700 bg-neutral-950">
          <Webcam
            ref={webcamRef}
            className="w-full h-full object-cover rounded-2xl"
            mirrored
            audio={false}
          />
          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full z-30 pointer-events-none"
          />
        </div>
      )}
    </div>
  );
};

export default ObjectDetections;
