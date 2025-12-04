// src/components/PreviewPlayer.tsx
import React, { useRef, useState } from 'react';
import type {
  VideoFileState,
  PromoTextSettings,
  PromoPosition,
  PromoTiming,
} from '../types';

type Props = {
  video: VideoFileState;
  promoText: PromoTextSettings;
  position: PromoPosition;
  timing: PromoTiming;
  onPositionChange: (pos: PromoPosition) => void;
};

export const PreviewPlayer: React.FC<Props> = ({
  video,
  promoText,
  position,
  timing,
  onPositionChange,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const epsilon = 0.05;

  const safeStart = timing.startTime || 0;
  const safeDuration = timing.duration || 0;

  const isVisible =
    promoText.code.trim().length > 0 &&
    currentTime + epsilon >= safeStart &&
    currentTime - epsilon <= safeStart + safeDuration;

  const calcStyle = (): React.CSSProperties => ({
    position: 'absolute',
    left: `${position.xPercent}%`,
    top: `${position.yPercent}%`,
    transform: 'translate(-50%, -50%)',
    whiteSpace: 'nowrap',
    textAlign: promoText.align,
    padding: '0 5px',
    fontFamily: promoText.fontFamily,
    fontSize: promoText.fontSize,
    fontWeight: promoText.fontWeight,
    color: promoText.color,
    backgroundColor: hexToRgba(
      promoText.backgroundColor,
      promoText.backgroundOpacity,
    ),
    cursor: 'move',
  });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;

    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;

    onPositionChange({
      xPercent: Math.min(95, Math.max(5, x)),
      yPercent: Math.min(95, Math.max(5, y)),
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="preview-card">
      <div className="preview-header">
        <h2>Предпросмотр</h2>
      </div>
      <div className="preview-body">
        {video.url ? (
          <>
            <div
              className="preview-video-wrapper"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div className="video-container" ref={containerRef}>
                <video
                  ref={videoRef}
                  src={video.url}
                  controls
                  className="preview-video"
                  onTimeUpdate={(e) =>
                    setCurrentTime(e.currentTarget.currentTime)
                  }
                />

                {isVisible && (
                  <div
                    className={
                      'promo-overlay' + (isDragging ? ' dragging' : '')
                    }
                    style={calcStyle()}
                    onMouseDown={handleMouseDown}
                  >
                    {promoText.code}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <p>Сначала загрузи видео.</p>
        )}
      </div>
    </div>
  );
};

function hexToRgba(hex: string, alpha: number): string {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  const n = parseInt(c, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
