import React, { useState } from 'react';
import { 
  X, 
  Type,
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
import type { ElementType } from '../types/types';

interface ElementsPanelProps {
  onElementTypeSelect: (type: ElementType) => void;
  onClose: () => void;
}

const ElementsPanel: React.FC<ElementsPanelProps> = ({ 
  onElementTypeSelect, 
  onClose 
}) => {
  const [activeTab, setActiveTab] = useState<'elements' | 'contents'>('elements');

  const elementTypes = [
    {
      type: 'text' as ElementType,
      icon: <Type size={18} />,
      label: 'Text',
      description: 'Add text overlay to the video'
    },
    {
      type: 'pointer' as ElementType,
      icon: <MousePointer size={18} />,
      label: 'Pointers',
      description: 'Add pointer indicators'
    },
    {
      type: 'image' as ElementType,
      icon: <ImageIcon size={18} />,
      label: 'Images',
      description: 'Add image overlay'
    },
    {
      type: 'opener' as ElementType,
      icon: <ExternalLink size={18} />,
      label: 'Openers',
      description: 'Add opening elements'
    },
    {
      type: 'half-screen' as ElementType,
      icon: <Columns size={18} />,
      label: 'Half Screen Titles',
      description: 'Add half-screen title overlays'
    },
    {
      type: 'lower-third' as ElementType,
      icon: <AlignLeft size={18} />,
      label: 'Lower Thirds (Titles)',
      description: 'Add lower third title graphics'
    },
    {
      type: 'logo' as ElementType,
      icon: <Copyright size={18} />,
      label: 'Logo',
      description: 'Add logo overlay'
    },
    {
      type: 'person' as ElementType,
      icon: <User size={18} />,
      label: 'Person',
      description: 'Add person information'
    },
    {
      type: 'embed' as ElementType,
      icon: <Code size={18} />,
      label: 'Embed',
      description: 'Embed external content'
    },
    {
      type: 'button' as ElementType,
      icon: <Hand size={18} />,
      label: 'Interactive Buttons',
      description: 'Add clickable buttons'
    },
    {
      type: 'question' as ElementType,
      icon: <HelpCircle size={18} />,
      label: 'Interactive Questions',
      description: 'Add quiz questions'
    }
  ];

  return (
    <div className="elements-panel">
      <div className="panel-header">
        <h3>Add element</h3>
        <button className="close-panel-btn" onClick={onClose}>
          <X size={16} />
        </button>
      </div>
      
      <div className="panel-tabs">
        <button 
          className={`tab-btn ${activeTab === 'elements' ? 'active' : ''}`}
          onClick={() => setActiveTab('elements')}
        >
          Element list
        </button>
        <button 
          className={`tab-btn ${activeTab === 'contents' ? 'active' : ''}`}
          onClick={() => setActiveTab('contents')}
        >
          Contents
        </button>
      </div>
      
      <div className="panel-content">
        {activeTab === 'elements' && (
          <div className="elements-tab">
            <h4>ELEMENTS</h4>
            <div className="element-types-list">
              {elementTypes.map((elementType) => (
                <div 
                  key={elementType.type}
                  className="element-item"
                  onClick={() => onElementTypeSelect(elementType.type)}
                  title={elementType.description}
                >
                  <div className="element-icon">
                    {elementType.icon}
                  </div>
                  <span className="element-label">
                    {elementType.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'contents' && (
          <div className="contents-tab">
            <h4>CONTENTS</h4>
            <div className="content-templates">
              <p>Content templates will appear here</p>
              <div className="template-item">
                <div className="template-preview">
                  <div className="preview-placeholder">Template 1</div>
                </div>
                <span>Basic Text Template</span>
              </div>
              <div className="template-item">
                <div className="template-preview">
                  <div className="preview-placeholder">Template 2</div>
                </div>
                <span>Question Template</span>
              </div>
              <div className="template-item">
                <div className="template-preview">
                  <div className="preview-placeholder">Template 3</div>
                </div>
                <span>Button Template</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ElementsPanel;
