import type {
  VideoFileState,
  PromoTextSettings,
  PromoPosition,
  PromoTiming,
} from './types';

type RenderPayload = {
  promoText: PromoTextSettings;
  position: PromoPosition;
  timing: PromoTiming;
};

const BACKEND_URL = 'http://localhost:3000'; 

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
    const text = await response.text();
    throw new Error(text || 'Ошибка при рендере видео на сервере');
  }

  const blob = await response.blob();
  if (!blob || !blob.size) {
    throw new Error('Пустой ответ от сервера при рендере видео');
  }

  return blob;
}
