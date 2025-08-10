import React from 'react';
import { useDrag } from 'react-dnd';
import { 
  MousePointer, 
  Image as ImageIcon, 
  ExternalLink, 
  Columns, 
  AlignLeft, 
  Copyright, 
  User, 
  Code, 
  Hand, 
  HelpCircle 
} from 'lucide-react';
import type { InteractiveElement } from '../types/types';

interface InteractiveOverlayProps {
  elements: InteractiveElement[];
  containerSize: { width: number; height: number };
  onElementClick: (element: InteractiveElement) => void;
}

interface DraggableElementProps {
  element: InteractiveElement;
  onElementClick: (element: InteractiveElement) => void;
}

const DraggableElement: React.FC<DraggableElementProps> = ({ 
  element, 
  onElementClick 
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'interactive-element',
    item: { id: element.id, element },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const getElementIcon = () => {
    switch (element.type) {
      case 'text':
        return null;
      case 'pointer':
        return <MousePointer size={16} />;
      case 'image':
        return <ImageIcon size={16} />;
      case 'opener':
        return <ExternalLink size={16} />;
      case 'half-screen':
        return <Columns size={16} />;
      case 'lower-third':
        return <AlignLeft size={16} />;
      case 'logo':
        return <Copyright size={16} />;
      case 'person':
        return <User size={16} />;
      case 'embed':
        return <Code size={16} />;
      case 'button':
        return <Hand size={16} />;
      case 'question':
        return <HelpCircle size={16} />;
      default:
        return null;
    }
  };

  const renderElementContent = () => {
    switch (element.type) {
      case 'text':
        return (
          <div
            style={{
              ...element.style,
              cursor: 'move',
              userSelect: 'none',
              display: 'inline-block',
              minWidth: '50px',
              minHeight: '20px'
            }}
          >
            {element.content || 'Text Element'}
          </div>
        );
      
      case 'image':
        return (
          <div
            style={{
              ...element.style,
              cursor: 'move',
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: '100px',
              minHeight: '100px',
              border: '2px dashed #ccc'
            }}
          >
            {element.imageUrl ? (
              <img 
                src={element.imageUrl} 
                alt="Interactive element" 
                style={{ maxWidth: '100%', maxHeight: '100%' }}
              />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <ImageIcon size={16} />
                <span>Image</span>
              </div>
            )}
          </div>
        );
      
      case 'button':
        return (
          <button
            style={{
              ...element.style,
              cursor: 'move',
              border: '1px solid #007bff',
              backgroundColor: element.style.backgroundColor || '#007bff',
              color: element.style.color || 'white',
              padding: `${element.style.padding || 8}px ${(element.style.padding || 8) * 1.5}px`,
              borderRadius: element.style.borderRadius || 4,
              fontSize: element.style.fontSize || 14,
              fontWeight: 'bold'
            }}
          >
            {element.content || 'Button'}
          </button>
        );
      
      case 'question':
        return (
          <div
            style={{
              ...element.style,
              cursor: 'move',
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: element.style.padding || 12,
              backgroundColor: element.style.backgroundColor || 'rgba(0,0,0,0.8)',
              borderRadius: element.style.borderRadius || 8,
              minWidth: '200px'
            }}
          >
            <HelpCircle size={16} />
            <span>{element.content || 'Interactive Question'}</span>
          </div>
        );
      
      default:
        return (
          <div
            style={{
              ...element.style,
              cursor: 'move',
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: element.style.padding || 8,
              backgroundColor: element.style.backgroundColor || 'rgba(0,0,0,0.7)',
              borderRadius: element.style.borderRadius || 4
            }}
          >
            {getElementIcon()}
            <span>{element.content || `${element.type} Element`}</span>
          </div>
        );
    }
  };

  return (
    <div
      ref={drag}
      className={`interactive-element ${isDragging ? 'dragging' : ''}`}
      style={{
        position: 'absolute',
        left: `${element.position.x}%`,
        top: `${element.position.y}%`,
        zIndex: 10,
        opacity: isDragging ? 0.5 : 1,
        transform: isDragging ? 'rotate(5deg)' : 'none'
      }}
      onClick={(e) => {
        e.stopPropagation();
        onElementClick(element);
      }}
    >
      {renderElementContent()}
    </div>
  );
};

const InteractiveOverlay: React.FC<InteractiveOverlayProps> = ({
  elements,
  onElementClick
}) => {
  return (
    <div 
      className="interactive-overlay"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5
      }}
    >
      {elements.map((element) => (
        <div key={element.id} style={{ pointerEvents: 'auto' }}>
          <DraggableElement 
            element={element} 
            onElementClick={onElementClick}
          />
        </div>
      ))}
    </div>
  );
};

export default InteractiveOverlay;
