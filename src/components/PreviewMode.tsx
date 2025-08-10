import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import type { InteractiveElement } from '../types/types';

interface PreviewModeProps {
  elements: InteractiveElement[];
  onExitPreview: () => void;
}

const PreviewMode: React.FC<PreviewModeProps> = ({
  elements,
  onExitPreview
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [showQuiz, setShowQuiz] = useState<InteractiveElement | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Filter elements that should be visible at current time
  const visibleElements = elements.filter(
    element => currentTime >= element.startTime && currentTime <= element.endTime
  );

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    setCurrentTime(video.currentTime);
  };

  const handleElementClick = (element: InteractiveElement) => {
    if (!element.action) return;

    switch (element.action.type) {
      case 'link':
        if (element.action.value) {
          window.open(element.action.value, '_blank');
        }
        break;
      
      case 'pause':
        if (videoRef.current) {
          videoRef.current.pause();
        }
        break;
      
      case 'jump':
        if (videoRef.current && element.action.targetTime !== undefined) {
          videoRef.current.currentTime = element.action.targetTime;
        }
        break;
      
      case 'quiz':
        setShowQuiz(element);
        if (videoRef.current) {
          videoRef.current.pause();
        }
        break;
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null || !showQuiz) return;

    const isCorrect = selectedAnswer === (showQuiz.action?.correctAnswer || 1) - 1;
    setQuizAnswered(true);

    // Show result for a moment, then continue
    setTimeout(() => {
      setShowQuiz(null);
      setQuizAnswered(false);
      setSelectedAnswer(null);
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 2000);
  };

  const renderInteractiveElement = (element: InteractiveElement) => {
    const style = {
      position: 'absolute' as const,
      left: `${element.position.x}%`,
      top: `${element.position.y}%`,
      zIndex: 20,
      cursor: element.action ? 'pointer' : 'default',
      ...element.style
    };

    switch (element.type) {
      case 'text':
        return (
          <div
            key={element.id}
            style={style}
            onClick={() => handleElementClick(element)}
          >
            {element.content}
          </div>
        );

      case 'button':
        return (
          <button
            key={element.id}
            style={{
              ...style,
              border: '1px solid #007bff',
              backgroundColor: element.style.backgroundColor || '#007bff',
              color: element.style.color || 'white',
              padding: `${element.style.padding || 8}px ${(element.style.padding || 8) * 1.5}px`,
              borderRadius: element.style.borderRadius || 4,
              fontSize: element.style.fontSize || 14,
              fontWeight: 'bold'
            }}
            onClick={() => handleElementClick(element)}
          >
            {element.content}
          </button>
        );

      case 'image':
        return (
          <div
            key={element.id}
            style={style}
            onClick={() => handleElementClick(element)}
          >
            {element.imageUrl ? (
              <img 
                src={element.imageUrl} 
                alt="Interactive element" 
                style={{ 
                  maxWidth: `${element.width}px` || '200px', 
                  maxHeight: `${element.height}px` || '200px' 
                }}
              />
            ) : (
              <div style={{ 
                width: `${element.width}px` || '200px', 
                height: `${element.height}px` || '200px',
                backgroundColor: '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed #ccc'
              }}>
                Image Placeholder
              </div>
            )}
          </div>
        );

      default:
        return (
          <div
            key={element.id}
            style={style}
            onClick={() => handleElementClick(element)}
          >
            {element.content || `${element.type} element`}
          </div>
        );
    }
  };

  return (
    <div className="preview-mode">
      <div className="preview-header">
        <h3>Preview Mode</h3>
        <button className="btn btn-exit-preview" onClick={onExitPreview}>
          <X size={16} />
          Exit Preview
        </button>
      </div>
      
      <div className="preview-container">
        <video
          ref={videoRef}
          className="preview-video"
          controls
          src="https://files.vidstack.io/sprite-fight/720p.mp4"
          onTimeUpdate={handleTimeUpdate}
          style={{ width: '100%', height: 'auto' }}
        >
          Your browser does not support the video tag.
        </video>
        
        {/* Interactive Elements Overlay */}
        <div className="preview-overlay">
          {visibleElements.map(element => renderInteractiveElement(element))}
        </div>
      </div>
      
      {/* Quiz Modal */}
      {showQuiz && (
        <div className="quiz-modal-overlay">
          <div className="quiz-modal">
            <div className="quiz-header">
              <h3>Quiz Question</h3>
            </div>
            
            <div className="quiz-body">
              <p className="quiz-question">{showQuiz.content}</p>
              
              {!quizAnswered && (
                <div className="quiz-options">
                  {showQuiz.action?.options?.map((option, index) => (
                    <div key={index} className="quiz-option">
                      <label>
                        <input
                          type="radio"
                          name="quiz-answer"
                          value={index}
                          checked={selectedAnswer === index}
                          onChange={() => handleQuizAnswer(index)}
                        />
                        {option}
                      </label>
                    </div>
                  ))}
                  
                  <button
                    className="btn btn-submit-quiz"
                    onClick={handleQuizSubmit}
                    disabled={selectedAnswer === null}
                  >
                    Submit Answer
                  </button>
                </div>
              )}
              
              {quizAnswered && (
                <div className="quiz-result">
                  {selectedAnswer === (showQuiz.action?.correctAnswer || 1) - 1 ? (
                    <div className="correct-answer">
                      <h4>✅ Correct!</h4>
                      <p>Well done! That's the right answer.</p>
                    </div>
                  ) : (
                    <div className="incorrect-answer">
                      <h4>❌ Incorrect</h4>
                      <p>The correct answer was: {showQuiz.action?.options?.[((showQuiz.action?.correctAnswer || 1) - 1)]}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreviewMode;
