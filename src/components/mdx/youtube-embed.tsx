import React from 'react';

interface YoutubeEmbedProps {
  videoId: string;
  title?: string;
}

export function YoutubeEmbed({ videoId, title = "YouTube video player" }: YoutubeEmbedProps) {
  return (
    <div className="my-8 w-full max-w-4xl mx-auto">
      <div 
        className="relative w-full overflow-hidden rounded-xl border border-border/50 shadow-md bg-card" 
        style={{ paddingTop: '56.25%' }} // 16:9 Aspect Ratio
      >
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}