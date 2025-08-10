import React, { useRef, useEffect } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import type { InteractiveElement, TimelineElement } from '../types/types';

interface TimelineProps {
  elements: InteractiveElement[];
  currentTime: number;
  duration: number;
  onElementEdit: (element: InteractiveElement) => void;
  onElementDelete: (elementId: string) => void;
  onTimeChange: (time: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({
  elements,
  currentTime,
  duration,
  onElementEdit,
  onElementDelete,
  onTimeChange
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Convert elements to timeline elements with calculated positions
  const timelineElements: TimelineElement[] = elements.map(element => ({
    ...element,
    duration: element.endTime - element.startTime,
    startPercent: duration > 0 ? (element.startTime / duration) * 100 : 0,
    widthPercent: duration > 0 ? ((element.endTime - element.startTime) / duration) * 100 : 0
  }));

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current || duration === 0) return;
    
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    
    onTimeChange(Math.max(0, Math.min(duration, newTime)));
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getElementColor = (type: string): string => {
    const colors: Record<string, string> = {
      text: '#3b82f6',
      pointer: '#f59e0b',
      image: '#10b981',
      opener: '#8b5cf6',
      'half-screen': '#ef4444',
      'lower-third': '#06b6d4',
      logo: '#f97316',
      person: '#84cc16',
      embed: '#6366f1',
      button: '#ec4899',
      question: '#14b8a6'
    };
    return colors[type] || '#64748b';
  };

  // Update progress bar position
  useEffect(() => {
    if (progressRef.current && duration > 0) {
      const percentage = (currentTime / duration) * 100;
      progressRef.current.style.left = `${percentage}%`;
    }
  }, [currentTime, duration]);

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <h4>Timeline</h4>
        <div className="time-display">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>
      
      <div 
        ref={timelineRef}
        className="timeline"
        onClick={handleTimelineClick}
      >
        {/* Timeline track */}
        <div className="timeline-track">
          {/* Time markers */}
          <div className="time-markers">
            {Array.from({ length: Math.ceil(duration / 10) + 1 }, (_, i) => {
              const time = i * 10;
              const left = duration > 0 ? (time / duration) * 100 : 0;
              return (
                <div
                  key={i}
                  className="time-marker"
                  style={{ left: `${left}%` }}
                >
                  <div className="marker-line"></div>
                  <span className="marker-time">{formatTime(time)}</span>
                </div>
              );
            })}
          </div>
          
          {/* Progress indicator */}
          <div
            ref={progressRef}
            className="progress-indicator"
            style={{ left: '0%' }}
          />
        </div>
        
        {/* Timeline elements */}
        <div className="timeline-elements">
          {timelineElements.map((element, index) => (
            <div
              key={element.id}
              className="timeline-element"
              style={{
                left: `${element.startPercent}%`,
                width: `${element.widthPercent}%`,
                backgroundColor: getElementColor(element.type),
                top: `${(index % 5) * 35 + 50}px`, // Stack elements vertically
                minWidth: '40px'
              }}
              title={`${element.type}: ${element.content || 'No content'} (${formatTime(element.startTime)} - ${formatTime(element.endTime)})`}
            >
              <div className="element-content">
                <span className="element-type">{element.type}</span>
                <span className="element-duration">
                  {formatTime(element.duration)}
                </span>
              </div>
              
              <div className="element-actions">
                <button
                  className="element-action-btn edit-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onElementEdit(element);
                  }}
                  title="Edit element"
                >
                  <Edit size={12} />
                </button>
                <button
                  className="element-action-btn delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onElementDelete(element.id);
                  }}
                  title="Delete element"
                >
                  <Trash2 size={12} />
                </button>
              </div>
              
              {/* Resize handles */}
              <div className="resize-handle resize-handle-left"></div>
              <div className="resize-handle resize-handle-right"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Timeline controls */}
      {/* <div className="timeline-controls">
        <div className="timeline-info">
          <span className="elements-count">
            {elements.length} element{elements.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="timeline-zoom">
          <button className="zoom-btn">-</button>
          <span className="zoom-level">100%</span>
          <button className="zoom-btn">+</button>
        </div>
      </div> */}
    </div>
  );
};

export default Timeline;
