import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImage {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  images: readonly LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  activeIndex,
  onClose,
  onNavigate
}) => {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onNavigate((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;
  const item = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#082F49]/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-white border border-[#7DD3FC] shadow-2xl"
      >
        <div className="bg-white flex items-center justify-center max-h-[72vh] overflow-hidden">
          <img
            src={item.src}
            alt={item.title}
            className="w-full max-h-[72vh] object-contain"
          />
        </div>

        <div className="px-5 py-4 flex items-center justify-between gap-4 bg-[#031B33] border-t border-[#38BDF8]/25">
          <div className="min-w-0">
            {item.subtitle && (
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold">
                {item.subtitle}
              </p>
            )}
            <p className="font-display font-bold text-white text-base sm:text-lg truncate">
              {item.title}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="p-2 rounded-full border border-[#38BDF8]/35 bg-white/10 text-white hover:border-[#38BDF8] hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono-tech text-[#BAE6FD] tabular-nums px-1">
                  {activeIndex + 1}/{images.length}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % images.length)}
                  aria-label="Next image"
                  className="p-2 rounded-full border border-[#38BDF8]/35 bg-white/10 text-white hover:border-[#38BDF8] hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#38BDF8]/35 bg-white/10 text-xs font-semibold text-white hover:border-[#FF8A3D] hover:text-[#FF8A3D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
