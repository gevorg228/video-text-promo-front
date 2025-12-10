  // src/App.tsx
  import React, { useState, useCallback, useEffect } from 'react';
  import type {
    VideoFileState,
    PromoTextSettings,
    PromoPosition,
    PromoTiming,
    RenderStatus,
  } from '../types';
  import { VideoUpload } from './VideoUpload';  
  import { PromoSettings } from './PromoSettings';
  import { TimingSettings } from './TimingSettings';
  import { PreviewPlayer } from './PreviewPlayer';
  import { renderPromoVideo } from '../ffmpegClient';
  import './App.css';

  const DEFAULT_VIDEO_URL = '/vid/default-video.mp4';

  const App: React.FC = () => {
    const [video, setVideo] = useState<VideoFileState>({
      file: null,
      url: null,
      duration: null,
      width: null,
      height: null,
    });

    const [promoText, setPromoText] = useState<PromoTextSettings>({
      code: '', 
      fontFamily: 'Arial',
      fontSize: 24,
      color: '#ffffff',
      backgroundColor: '#000000',
      backgroundOpacity: 0.5,
      fontWeight: 'normal',
      align: 'center',
    });

    const [position, setPosition] = useState<PromoPosition>({
      xPercent: 50,
      yPercent: 50,
    });

    const [timing, setTiming] = useState<PromoTiming>({
      startTime: 0,
      duration: 5,
    });


    const [renderStatus, setRenderStatus] = useState<RenderStatus>('idle');
    const [renderedUrl, setRenderedUrl] = useState<string | null>(null);
    const [renderError, setRenderError] = useState<string | null>(null);

    // ⬇️ грузим дефолтное видео один раз
    useEffect(() => {
      // если уже есть видео (на всякий) — не трогаем
      if (video.file || video.url) return;

      const loadDefaultVideo = async () => {
        try {
          const response = await fetch(DEFAULT_VIDEO_URL);
          if (!response.ok) {
            console.error('Не удалось загрузить дефолтное видео');
            return;
          }

          const blob = await response.blob();
          const file = new File([blob], 'default-video.mp4', {
            type: blob.type || 'video/mp4',
          });

          const url = URL.createObjectURL(file);

          const tempVideo = document.createElement('video');
          tempVideo.preload = 'metadata';
          tempVideo.src = url;

          tempVideo.onloadedmetadata = () => {
            const duration = tempVideo.duration;

            setVideo({
              file,
              url,
              duration,
              width: tempVideo.videoWidth,
              height: tempVideo.videoHeight,
            });
          };

          tempVideo.onerror = () => {
            URL.revokeObjectURL(url);
            console.error('Не удалось прочитать дефолтное видео');
          };
        } catch (e) {
          console.error('Ошибка при загрузке дефолтного видео', e);
        }
      };

      loadDefaultVideo();
    }, [video.file, video.url]);
    // ⬆️ конец блока дефолтного видео

    const isReadyForRender =
      Boolean(video.file && video.duration) &&
      promoText.code.trim().length > 0;

    const handleRenderClick = useCallback(async () => {
      if (!video.file || !isReadyForRender) return;

      try {
        setRenderError(null);
        setRenderStatus('rendering');

        const blob = await renderPromoVideo(
          video,
          promoText,
          position,
          timing,
        );

        // если до этого уже был objectURL — чистим его
        setRenderedUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return prev;
        });

        const objectUrl = URL.createObjectURL(blob);
        setRenderedUrl(objectUrl);
        setRenderStatus('success');
      } catch (err) {
        console.error(err);
        setRenderStatus('error');
        setRenderedUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return null;
        });
        setRenderError(
          err instanceof Error ? err.message : 'Ошибка при рендере видео',
        );
      }
}, [video, promoText, position, timing, isReadyForRender]);

    return (
      <div className="app-root">
        <main className="app-main">
          <section className="left-panel">
            <VideoUpload video={video}/>
      
            <PromoSettings promoText={promoText} onChange={setPromoText} />

            <TimingSettings
              timing={timing}
              onChange={setTiming}
              videoDuration={video.duration}
            />

            <div className="render-controls">
              <button
                type="button"
                className="btn primary"
                disabled={!isReadyForRender || renderStatus === 'rendering'}
                onClick={handleRenderClick}
              >
                {renderStatus === 'rendering' ? 'Рендерим…' : 'Сгенерировать'}
              </button>

              {renderStatus === 'rendering' && (
                <span className="status-text">
                  Рендерим видео… это может занять время.
                </span>
              )}

              {renderStatus === 'error' && renderError && (
                <span className="status-text error-text">{renderError}</span>
              )}

              {renderStatus === 'success' && renderedUrl && (
                <a
                  href={renderedUrl}
                  download="promo-video.mp4"
                  className="status-text link-text"
                >
                  Скачать итоговое видео
                </a>
              )}
            </div>
          </section>

          <section className="right-panel">
            <PreviewPlayer
              video={video}
              promoText={promoText}
              position={position}
              timing={timing}
              onPositionChange={setPosition}
            />
          </section>
        </main>
      </div>
    );
  };

  export default App;
