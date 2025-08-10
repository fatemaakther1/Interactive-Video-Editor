import React, { forwardRef, useEffect, useState } from 'react';
import { useDrop } from 'react-dnd';
import type { InteractiveElement } from '../types/types';
import InteractiveOverlay from './InteractiveOverlay';

interface VideoPlayerProps {
  elements: InteractiveElement[];
  currentTime: number;
  onTimeUpdate: (time: number) => void;
  onLoadedMetadata: (duration: number) => void;
  onElementClick: (element: InteractiveElement) => void;
}

const VideoPlayer = forwardRef<HTMLVideoElement, VideoPlayerProps>(({
  elements,
  currentTime,
  onTimeUpdate,
  onLoadedMetadata,
  onElementClick
}, ref) => {
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  
  // Sample video URL - replace with actual video source
  const videoSrc = "https://files.vidstack.io/sprite-fight/720p.mp4";

  const [{ isOver }, drop] = useDrop({
    accept: 'element',
    drop: (item: any, monitor) => {
      const offset = monitor.getDropResult();
      if (offset) {
        console.log('Dropped element at:', offset);
        // Handle drop logic here
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  useEffect(() => {
    const updateSize = () => {
      const container = document.querySelector('.video-container');
      if (container) {
        const rect = container.getBoundingClientRect();
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    onTimeUpdate(video.currentTime);
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    onLoadedMetadata(video.duration);
  };

  // Filter elements that should be visible at current time
  const visibleElements = elements.filter(
    element => currentTime >= element.startTime && currentTime <= element.endTime
  );

  return (
    <div 
      ref={drop}
      className={`video-container ${isOver ? 'drop-target' : ''}`}
      style={{ position: 'relative' }}
    >
      <video
        ref={ref}
        className="main-video"
        controls
        src={videoSrc}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        style={{ width: '100%', height: 'auto' }}
      >
        Your browser does not support the video tag.
      </video>
      
      <InteractiveOverlay
        elements={visibleElements}
        containerSize={containerSize}
        onElementClick={onElementClick}
      />
    </div>
  );
});

VideoPlayer.displayName = 'VideoPlayer';

export default VideoPlayer;
