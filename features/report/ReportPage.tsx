
import React, { useState } from 'react';
import { Camera, Check, Triangle } from 'lucide-react';
import { VoiceButton } from '../../components/VoiceButton';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ReportPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [type, setType] = useState('');
  const { speak } = useAccessibility();

  const hazardTypes = [
    { label: 'Stairs', icon: '🪜' },
    { label: 'Pothole', icon: '🕳️' },
    { label: 'Blocked Way', icon: '🚧' },
    { label: 'Broken Ramp', icon: '♿' },
  ];

  const handleReport = () => {
    speak("Reporting hazard. Location tagged. Thank you for making the city more accessible.");
    setStep(3);
    setTimeout(() => setStep(1), 3000);
  };

  return (
    <div className="w-full h-full p-6 flex flex-col gap-6 overflow-y-auto bg-[#121212]">
      <h2 className="text-4xl font-black text-white mb-2">Report Hazard</h2>
      
      {step === 1 && (
        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="w-full aspect-video bg-gray-800 rounded-3xl border-4 border-dashed border-gray-600 flex flex-col items-center justify-center gap-4">
            <Camera size={64} className="text-gray-400" />
            <VoiceButton label="Snap Photo of Hazard" onClick={() => { speak("Camera click sound"); setStep(2); }} />
          </div>
          <p className="text-xl text-gray-400 text-center">Your photo helps others see what the obstacle looks like.</p>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4">
           <p className="text-2xl font-bold">Select Hazard Type:</p>
           <div className="grid grid-cols-2 gap-4">
             {hazardTypes.map(h => (
               <VoiceButton 
                 key={h.label} 
                 label={h.label} 
                 variant={type === h.label ? 'hazard' : 'outline'}
                 className="h-32 flex-col"
                 onClick={() => { setType(h.label); speak(`Selected ${h.label}`); }}
               >
                 <span className="text-4xl mb-2">{h.icon}</span>
                 <span className="font-bold">{h.label}</span>
               </VoiceButton>
             ))}
           </div>
           
           <VoiceButton 
             label="Submit Report" 
             variant="primary" 
             disabled={!type}
             className="mt-8 py-8"
             onClick={handleReport}
           />
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 animate-in zoom-in">
           <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center shadow-2xl">
              <Check size={64} className="text-white" />
           </div>
           <p className="text-3xl font-black text-center uppercase tracking-wider">Report Filed Successfully!</p>
        </div>
      )}
    </div>
  );
};
