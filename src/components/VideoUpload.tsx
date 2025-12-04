// src/components/VideoUpload.tsx
import React from 'react';
import type { VideoFileState } from '../types';

type Props = {
  video: VideoFileState;
};

export const VideoUpload: React.FC<Props> = () => {
  return (
    // <div className="card">
    //   <div className="card-header">
    //     <h2>Видео</h2>
    //   </div>
    //   <div className="card-body">
    //     {video.url ? (
    //       <div className="video-info">
    //         <p>Файл: {video.file?.name ?? 'default.mp4'}</p>
    //         {video.duration && (
    //           <p>Длительность: {video.duration.toFixed(1)} сек</p>
    //         )}
    //         {video.width && video.height && (
    //           <p>
    //             Разрешение: {video.width}×{video.height}
    //           </p>
    //         )}
    //       </div>
    //     ) : (
    //       <p>Загружаем дефолтное видео…</p>
    //     )}
    //   </div>
    // </div>
    <>
    </>
  );
};
