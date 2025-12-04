// src/components/TimingSettings.tsx
import React from 'react';
import type { PromoTiming } from '../types';

type Props = {
  timing: PromoTiming;
  onChange: (timing: PromoTiming) => void; // оставляем для совместимости, но не используем
  videoDuration: number | null;
};

export const TimingSettings: React.FC<Props> = ({
  timing,
  // videoDuration,
}) => {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Время появления текста</h2>
      </div>
      <div className="card-body timing-settings">
        {/* {videoDuration ? (
          <p className="hint">
            Длительность видео: {videoDuration.toFixed(1)} сек
          </p>
        ) : (
          <p className="hint">Видео ещё не загружено.</p>
        )} */}

        <p className="hint">
          Текст показывается с{' '}
          <strong>{timing.startTime}</strong> секунды в течение{' '}
          <strong>{timing.duration}</strong> секунд.
        </p>
      </div>
    </div>
  );
};
