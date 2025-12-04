// src/components/PromoSettings.tsx
import React from 'react';
import type { PromoTextSettings } from '../types';

type Props = {
  promoText: PromoTextSettings;
  onChange: (settings: PromoTextSettings) => void;
};

// const FONT_OPTIONS = ['Arial','Roboto'];

export const PromoSettings: React.FC<Props> = ({ promoText, onChange }) => {
  const handleFieldChange = <K extends keyof PromoTextSettings>(
    field: K,
    value: PromoTextSettings[K],
  ) => {
    onChange({ ...promoText, [field]: value });
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Настройки промокода</h2>
      </div>
      <div className="card-body promo-settings">
        <label className="field">
          <span>Промокод</span>
          <input
            type="text"
            inputMode="numeric"
            pattern="\d*"
            value={promoText.code}
            onChange={(e) => {
              handleFieldChange('code', e.target.value.replace(/\D+/g, ''));
            }}
            placeholder="12345"
          />
        </label>

        {/* <label className="field">
          <span>Шрифт</span>
          <select
            value={promoText.fontFamily}
            onChange={(e) => handleFieldChange('fontFamily', e.target.value)}
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </label> */}

        {/* <label className="field">
          <span>Размер (px)</span>
          <input
            type="number"
            min={12}
            max={150}
            value={promoText.fontSize}
            onChange={(e) =>
              handleFieldChange('fontSize', Number(e.target.value))
            }
          />
        </label> */}

        {/* <label className="field">
          <span>Цвет текста</span>
          <input
            type="color"
            value={promoText.color}
            onChange={(e) => handleFieldChange('color', e.target.value)}
          />
        </label> */}

        {/* <label className="field">
          <span>Фон под текстом</span>
          <input
            type="color"
            value={promoText.backgroundColor}
            onChange={(e) =>
              handleFieldChange('backgroundColor', e.target.value)
            }
          />
        </label> */}

        {/* <label className="field">
          <span>Прозрачность фона</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={promoText.backgroundOpacity}
            onChange={(e) =>
              handleFieldChange('backgroundOpacity', Number(e.target.value))
            }
          />
        </label> */}

        {/* <label className="field">
          <span>Начертание</span>
          <select
            value={promoText.fontWeight}
            onChange={(e) =>
              handleFieldChange(
                'fontWeight',
                e.target.value as PromoTextSettings['fontWeight'],
              )
            }
          >
            <option value="normal">Обычный</option>
            <option value="bold">Жирный</option>
          </select>
        </label> */}
      </div>
    </div>
  );
};
