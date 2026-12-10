import React, { useState } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';

export default function BeforeAfterViewer({ beforeImage, afterImage }) {
  const [sliderPos, setSliderPos] = useState(50);

  if (!afterImage) {
    return (
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-300 flex items-center">
          <Camera className="w-4 h-4 text-sky-400 mr-1.5" /> Primary Issue Photo
        </span>
        <img src={beforeImage} alt="Before repair" className="w-full h-64 object-cover rounded-2xl border border-slate-700" />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-rose-400 flex items-center"><Camera className="w-4 h-4 mr-1" /> Before Repair</span>
        <span className="text-emerald-400 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> Resolution Proof</span>
      </div>

      <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-slate-700 select-none">
        {/* After Image (Background) */}
        <img src={afterImage} alt="After repair" className="absolute inset-0 w-full h-full object-cover" />

        {/* Before Image (Clipped overlay) */}
        <div 
          className="absolute inset-0 overflow-hidden" 
          style={{ width: `${sliderPos}%` }}
        >
          <img src={beforeImage} alt="Before repair" className="w-full h-64 object-cover max-w-none" style={{ width: '100%' }} />
        </div>

        {/* Slider Bar */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={(e) => setSliderPos(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />

        {/* Visual Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-10 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-lg">
            ↔
          </div>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 text-center">Drag slider to compare Before & After repair</p>
    </div>
  );
}
