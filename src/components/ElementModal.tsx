import React, { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import type { InteractiveElement } from '../types/types';

interface ElementModalProps {
  element: InteractiveElement;
  onSave: (element: InteractiveElement) => void;
  onClose: () => void;
}

const ElementModal: React.FC<ElementModalProps> = ({
  element,
  onSave,
  onClose
}) => {
  const [formData, setFormData] = useState<InteractiveElement>(element);

  useEffect(() => {
    setFormData(element);
  }, [element]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleStyleChange = (styleField: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      style: {
        ...prev.style,
        [styleField]: value
      }
    }));
  };

  const handlePositionChange = (axis: 'x' | 'y', value: number) => {
    setFormData(prev => ({
      ...prev,
      position: {
        ...prev.position,
        [axis]: value
      }
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const renderElementSpecificFields = () => {
    switch (formData.type) {
      case 'text':
        return (
          <>
            <div className="form-group">
              <label>Text Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Enter your text..."
                rows={3}
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Font Size</label>
                <input
                  type="number"
                  value={formData.style.fontSize || 16}
                  onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                  min="8"
                  max="72"
                />
              </div>
              <div className="form-group">
                <label>Text Color</label>
                <input
                  type="color"
                  value={formData.style.color || '#ffffff'}
                  onChange={(e) => handleStyleChange('color', e.target.value)}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Text Align</label>
              <select
                value={formData.style.textAlign || 'left'}
                onChange={(e) => handleStyleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </>
        );
      
      case 'image':
        return (
          <>
            <div className="form-group">
              <label>Image URL</label>
              <div className="image-upload">
                <input
                  type="url"
                  value={formData.imageUrl || ''}
                  onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                  placeholder="Enter image URL or upload..."
                />
                <button type="button" className="upload-btn">
                  <Upload size={16} />
                  Upload
                </button>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Width (px)</label>
                <input
                  type="number"
                  value={formData.width || 100}
                  onChange={(e) => handleInputChange('width', parseInt(e.target.value))}
                  min="10"
                  max="800"
                />
              </div>
              <div className="form-group">
                <label>Height (px)</label>
                <input
                  type="number"
                  value={formData.height || 100}
                  onChange={(e) => handleInputChange('height', parseInt(e.target.value))}
                  min="10"
                  max="600"
                />
              </div>
            </div>
          </>
        );
      
      case 'button':
        return (
          <>
            <div className="form-group">
              <label>Button Text</label>
              <input
                type="text"
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Button text..."
              />
            </div>
            
            <div className="form-group">
              <label>Action Type</label>
              <select
                value={formData.action?.type || 'link'}
                onChange={(e) => handleInputChange('action', { 
                  ...formData.action, 
                  type: e.target.value as 'link' | 'pause' | 'jump' | 'quiz'
                })}
              >
                <option value="link">Open Link</option>
                <option value="pause">Pause Video</option>
                <option value="jump">Jump to Time</option>
                <option value="quiz">Show Quiz</option>
              </select>
            </div>
            
            {formData.action?.type === 'link' && (
              <div className="form-group">
                <label>Link URL</label>
                <input
                  type="url"
                  value={formData.action?.value || ''}
                  onChange={(e) => handleInputChange('action', {
                    ...formData.action,
                    value: e.target.value
                  })}
                  placeholder="https://..."
                />
              </div>
            )}
            
            {formData.action?.type === 'jump' && (
              <div className="form-group">
                <label>Target Time (seconds)</label>
                <input
                  type="number"
                  value={formData.action?.targetTime || 0}
                  onChange={(e) => handleInputChange('action', {
                    ...formData.action,
                    targetTime: parseFloat(e.target.value)
                  })}
                  min="0"
                  step="0.1"
                />
              </div>
            )}
          </>
        );
      
      case 'question':
        return (
          <>
            <div className="form-group">
              <label>Question</label>
              <textarea
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Enter your question..."
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label>Answer Options (one per line)</label>
              <textarea
                value={formData.action?.options?.join('\n') || ''}
                onChange={(e) => handleInputChange('action', {
                  ...formData.action,
                  type: 'quiz',
                  options: e.target.value.split('\n').filter(opt => opt.trim())
                })}
                placeholder="Option 1\nOption 2\nOption 3"
                rows={4}
              />
            </div>
            
            <div className="form-group">
              <label>Correct Answer (1-based index)</label>
              <input
                type="number"
                value={formData.action?.correctAnswer || 1}
                onChange={(e) => handleInputChange('action', {
                  ...formData.action,
                  correctAnswer: parseInt(e.target.value)
                })}
                min="1"
                max={formData.action?.options?.length || 1}
              />
            </div>
          </>
        );
      
      default:
        return (
          <div className="form-group">
            <label>Content</label>
            <input
              type="text"
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Enter content..."
            />
          </div>
        );
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Configure {formData.type} Element</h3>
          <button className="close-modal-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        
        <div className="modal-body">
          <div className="form-section">
            <h4>Content</h4>
            {renderElementSpecificFields()}
          </div>
          
          <div className="form-section">
            <h4>Timing</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Start Time (seconds)</label>
                <input
                  type="number"
                  value={formData.startTime}
                  onChange={(e) => handleInputChange('startTime', parseFloat(e.target.value))}
                  min="0"
                  step="0.1"
                />
              </div>
              <div className="form-group">
                <label>End Time (seconds)</label>
                <input
                  type="number"
                  value={formData.endTime}
                  onChange={(e) => handleInputChange('endTime', parseFloat(e.target.value))}
                  min={formData.startTime + 0.1}
                  step="0.1"
                />
              </div>
            </div>
          </div>
          
          <div className="form-section">
            <h4>Position</h4>
            <div className="form-row">
              <div className="form-group">
                <label>X Position (%)</label>
                <input
                  type="number"
                  value={formData.position.x}
                  onChange={(e) => handlePositionChange('x', parseFloat(e.target.value))}
                  min="0"
                  max="100"
                  step="1"
                />
              </div>
              <div className="form-group">
                <label>Y Position (%)</label>
                <input
                  type="number"
                  value={formData.position.y}
                  onChange={(e) => handlePositionChange('y', parseFloat(e.target.value))}
                  min="0"
                  max="100"
                  step="1"
                />
              </div>
            </div>
          </div>
          
          <div className="form-section">
            <h4>Styling</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Background Color</label>
                <input
                  type="color"
                  value={formData.style.backgroundColor?.replace('rgba(0,0,0,0.7)', '#000000') || '#000000'}
                  onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Border Radius (px)</label>
                <input
                  type="number"
                  value={formData.style.borderRadius || 4}
                  onChange={(e) => handleStyleChange('borderRadius', parseInt(e.target.value))}
                  min="0"
                  max="50"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Padding (px)</label>
              <input
                type="number"
                value={formData.style.padding || 10}
                onChange={(e) => handleStyleChange('padding', parseInt(e.target.value))}
                min="0"
                max="50"
              />
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-save" onClick={handleSave}>
            Save Element
          </button>
        </div>
      </div>
    </div>
  );
};

export default ElementModal;
