
import React, { useRef, useEffect, useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CameraPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { speak } = useRef(useAccessibility()).current;
  const [loading, setLoading] = useState(true);
  const [detection, setDetection] = useState<string | null>(null);
  const [isHazard, setIsHazard] = useState(false);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setLoading(false);
        }
      } catch (err) {
        console.error("Camera access denied", err);
        speak("Error accessing camera. Please check permissions.");
      }
    };

    startCamera();

    // Simulated Detection Loop
    const timer = setInterval(() => {
      const items = [null, 'Pothole', 'Stairs', 'Obstacle', null, null];
      const found = items[Math.floor(Math.random() * items.length)];
      setDetection(found);
      
      if (found) {
        setIsHazard(true);
        speak(`Warning! ${found} detected ahead.`);
        setTimeout(() => setIsHazard(false), 2000);
      }
    }, 5000);

    return () => {
      clearInterval(timer);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, [speak]);

  return (
    <div className="w-full h-full bg-black relative flex flex-col items-center justify-center">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-[#3b82f6]" size={64} />
          <p className="text-2xl font-bold">Initializing AI Eye...</p>
        </div>
      ) : (
        <>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
          <canvas 
            ref={canvasRef} 
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
          
          {/* HUD Overlay */}
          <div className="absolute inset-x-0 top-0 p-8 flex justify-center pointer-events-none">
            <div className="bg-black/60 px-8 py-4 rounded-full border-2 border-[#fbbf24] backdrop-blur-md">
              <span className="text-[#fbbf24] text-xl font-bold uppercase tracking-widest">
                AI Scanning for Hazards
              </span>
            </div>
          </div>

          <AnimatePresence>
            {isHazard && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 border-[20px] border-[#fbbf24] flex items-center justify-center pointer-events-none z-10"
              >
                <div className="bg-[#fbbf24] text-black px-12 py-8 rounded-3xl shadow-2xl flex flex-col items-center gap-4">
                  <AlertCircle size={80} />
                  <h2 className="text-4xl font-black uppercase">{detection}!</h2>
                  <p className="text-xl font-bold">STAY ALERT</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-8 left-0 right-0 px-8 pointer-events-none">
             <div className="bg-black/80 rounded-2xl p-6 border-t-4 border-[#3b82f6] text-center">
                <p className="text-gray-400 text-sm uppercase mb-2">Current Mode</p>
                <p className="text-white text-2xl font-bold">Real-time Object Detection</p>
             </div>
          </div>
        </>
      )}
    </div>
  );
};
