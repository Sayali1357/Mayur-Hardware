import { useState } from 'react';
import { Lock } from 'lucide-react';

export default function ProductImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  zoomOnHover = true,
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F4F5F7] text-[#26384C]/60 p-6 select-none ${className}`}
        role="img"
        aria-label={alt || 'Mayur Hardware product placeholder'}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#26384C]/10 flex items-center justify-center mb-2">
          <Lock className="w-7 h-7 text-[#26384C]" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#26384C]">
          Mayur Hardware
        </span>
        <span className="text-[11px] text-[#222222]/50 mt-0.5">Image Pending</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-contain transition-transform duration-500 ease-out ${
          zoomOnHover ? 'group-hover:scale-105' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
