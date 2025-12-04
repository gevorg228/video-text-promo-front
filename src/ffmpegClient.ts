// src/ffmpegClient.ts
import type {
  VideoFileState,
  PromoTextSettings,
  PromoPosition,
  PromoTiming,
} from './types'; 

const BACKEND_URL = 'http://31.129.106.153:4000';

type RenderPayload = {
  promoText: PromoTextSettings;
  position: PromoPosition;
  timing: PromoTiming;
};

export async function renderPromoVideo(
  video: VideoFileState,
  promoText: PromoTextSettings,
  position: PromoPosition,
  timing: PromoTiming,
): Promise<Blob> {
  if (!video.file) {
    throw new Error('Нет загруженного видео');
  }

  const payload: RenderPayload = { promoText, position, timing };

  const form = new FormData();
  form.append('video', video.file);
  form.append('data', JSON.stringify(payload));

  const response = await fetch(`${BACKEND_URL}/render`, {
    method: 'POST',
    body: form,
  });

  

  if (!response.ok) {
    let message = 'Ошибка при рендере видео на сервере';
    try {
      const text = await response.text();
      if (text) message = text;
    } catch {}
    throw new Error(message);
  }

  const blob = await response.blob();

  if (!blob || !blob.size) {
    throw new Error('Пустой ответ от сервера при рендере видео');
  }

  return blob;
}
