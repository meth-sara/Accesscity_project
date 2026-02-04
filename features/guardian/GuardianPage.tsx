
import React, { useState } from 'react';
import { Shield, MapPin, Phone, AlertCircle } from 'lucide-react';
import { VoiceButton } from '../../components/VoiceButton';
import { useAccessibility } from '../../context/AccessibilityContext';

export const GuardianPage: React.FC = () => {
  const [isSOS, setIsSOS] = useState(false);
  const { speak } = useAccessibility();

  const handleSOS = () => {
    setIsSOS(true);
    speak("S.O.S Triggered! Sending location to your Guardian and Emergency Services.");
    // Simulate coordinates
    const lat = 40.7128;
    const lng = -74.0060;
    console.log(`SOS sent: ${lat}, ${lng}`);
    
    setTimeout(() => setIsSOS(false), 5000);
  };

  return (
    <div className="w-full h-full p-6 flex flex-col gap-8 bg-[#121212]">
      <div className="flex items-center gap-4 border-b border-gray-800 pb-6">
        <div className="bg-[#3b82f6]/20 p-4 rounded-2xl border-2 border-[#3b82f6]">
          <Shield size={40} className="text-[#3b82f6]" />
        </div>
        <div>
          <h2 className="text-3xl font-black">Guardian View</h2>
          <p className="text-[#3b82f6] font-bold">Connected to: Sarah (Mom)</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-gray-900/50 p-6 rounded-3xl border-2 border-gray-800 flex items-center gap-6">
          <div className="relative">
            <MapPin size={48} className="text-green-500" />
            <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 rounded-full animate-ping" />
          </div>
          <div>
            <p className="text-xl font-bold">Live Sharing Active</p>
            <p className="text-gray-400">Guardian can see your exact path.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <VoiceButton label="Call Sarah (Guardian)" variant="outline" className="justify-start px-8">
            <Phone size={28} /> Call Guardian
          </VoiceButton>
          <VoiceButton label="Share Route Progress" variant="outline" className="justify-start px-8">
            <MapPin size={28} /> Share Progress
          </VoiceButton>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <p className="text-center text-red-500 font-black animate-pulse uppercase tracking-widest text-sm">
            Emergency Only
          </p>
          <VoiceButton 
            label="TRIGGER SOS" 
            variant="hazard" 
            className={`h-32 bg-red-600 text-white border-4 border-red-400 transition-all ${isSOS ? 'scale-110 shadow-[0_0_50px_rgba(220,38,38,0.5)]' : ''}`}
            onClick={handleSOS}
          >
            <AlertCircle size={48} />
            <span className="text-3xl font-black">SEND S.O.S.</span>
          </VoiceButton>
        </div>
      </div>

      {isSOS && (
        <div className="absolute inset-0 bg-red-600 z-[100] flex flex-col items-center justify-center p-12 text-center gap-6 animate-in zoom-in">
          <AlertCircle size={120} className="animate-bounce" />
          <h1 className="text-6xl font-black italic">SOS SENT!</h1>
          <p className="text-2xl font-bold">Guardian Notified.</p>
          <p className="text-xl">Help is on the way to your location.</p>
        </div>
      )}
    </div>
  );
};
