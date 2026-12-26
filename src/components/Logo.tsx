import React from 'react';

const LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-26_at_4.49.39_PM_68b06688.jpeg';

export const TouskieLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`relative ${className} group rounded-2xl overflow-hidden shadow-lg shadow-red-600/20 ring-1 ring-white/10 shrink-0 bg-[#DC1C1E]`}>
      <img
        src={LOGO_SRC}
        alt="Touskié"
        className="w-full h-full object-cover scale-[1.36] transition-transform duration-300 group-hover:scale-[1.44]"
      />
    </div>
  );
};
