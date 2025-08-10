import React, { useState, useRef } from 'react';
import { 
  Save, 
  Eye, 
  Trash2, 
  Palette, 
  Plus,
  Video,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  Link
} from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import ElementsPanel from './ElementsPanel';
import Timeline from './Timeline';
import PreviewMode from './PreviewMode';
import ElementModal from './ElementModal';
import type { InteractiveElement, ElementType } from '../types/types';

const VideoEditor: React.FC = () => {
  const [isElementsPanelOpen, setIsElementsPanelOpen] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [elements, setElements] = useState<InteractiveElement[]>([]);
  const [selectedElement, setSelectedElement] = useState<InteractiveElement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleAddElement = () => {
    setIsElementsPanelOpen(true);
  };

  const handleElementTypeSelect = (type: ElementType) => {
    const newElement: InteractiveElement = {
      id: Date.now().toString(),
      type,
      startTime: currentTime,
      endTime: currentTime + 5, // Default 5 seconds duration
      position: { x: 50, y: 50 }, // Default position
      content: '',
      style: {
        fontSize: 16,
        color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderRadius: 4,
        padding: 10
      }
    };
    
    setSelectedElement(newElement);
    setIsModalOpen(true);
    setIsElementsPanelOpen(false);
  };

  const handleSaveElement = (element: InteractiveElement) => {
    if (elements.find(e => e.id === element.id)) {
      setElements(elements.map(e => e.id === element.id ? element : e));
    } else {
      setElements([...elements, element]);
    }
    setIsModalOpen(false);
    setSelectedElement(null);
  };

  const handleDeleteElement = (elementId: string) => {
    setElements(elements.filter(e => e.id !== elementId));
  };

  const handleDeleteAllElements = () => {
    setElements([]);
  };

  const handleSave = () => {
    // Implement save functionality
    console.log('Saving project...', elements);
  };

  const handlePreview = () => {
    setIsPreviewMode(true);
  };

  const handleExitPreview = () => {
    setIsPreviewMode(false);
  };

  if (isPreviewMode) {
    return (
      <PreviewMode 
        elements={elements}
        onExitPreview={handleExitPreview}
      />
    );
  }

  return (
    <div className="video-editor">
      {/* Header */}
      <header className="editor-header">
        <div className="header-left">
          <div className="logo">
            <Video className="logo-icon" />
            <span>Interactive Video Editor</span>
          </div>
        </div>
        
        <div className="header-center">
          <button className="btn btn-save" onClick={handleSave}>
            <Save size={16} />
            Save
          </button>
          <button className="btn btn-preview" onClick={handlePreview}>
            <Eye size={16} />
            Preview
          </button>
          <button className="btn btn-delete" onClick={handleDeleteAllElements}>
            <Trash2 size={16} />
            Delete all elements
          </button>
        </div>
        
        <div className="header-right">
          <button className="btn btn-skin">
            <Palette size={16} />
            Change skin
          </button>
          <button className="btn btn-add-element" onClick={handleAddElement}>
            <Plus size={16} />
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <div className="toolbar">
        <button className="tool-btn" title="Bold">
          <Bold size={14} />
        </button>
        <button className="tool-btn" title="Italic">
          <Italic size={14} />
        </button>
        <button className="tool-btn" title="Underline">
          <Underline size={14} />
        </button>
        <button className="tool-btn" title="Strike">
          <Strikethrough size={14} />
        </button>
        <div className="separator"></div>
        <button className="tool-btn" title="Font Size">
          <Type size={14} />
        </button>
        <button className="tool-btn" title="Text Color">
          <Palette size={14} />
        </button>
        <div className="separator"></div>
        <button className="tool-btn" title="Align Left">
          <AlignLeft size={14} />
        </button>
        <button className="tool-btn" title="Align Center">
          <AlignCenter size={14} />
        </button>
        <button className="tool-btn" title="Align Right">
          <AlignRight size={14} />
        </button>
        <div className="separator"></div>
        <button className="tool-btn" title="List">
          <List size={14} />
        </button>
        <button className="tool-btn" title="Link">
          <Link size={14} />
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="video-section">
          <VideoPlayer
            ref={videoRef}
            elements={elements}
            currentTime={currentTime}
            onTimeUpdate={setCurrentTime}
            onLoadedMetadata={(duration) => setVideoDuration(duration)}
            onElementClick={setSelectedElement}
          />
          
          <Timeline
            elements={elements}
            currentTime={currentTime}
            duration={videoDuration}
            onElementEdit={setSelectedElement}
            onElementDelete={handleDeleteElement}
            onTimeChange={setCurrentTime}
          />
        </div>

        {isElementsPanelOpen && (
          <ElementsPanel
            onElementTypeSelect={handleElementTypeSelect}
            onClose={() => setIsElementsPanelOpen(false)}
          />
        )}
      </div>

      {/* Element Configuration Modal */}
      {isModalOpen && selectedElement && (
        <ElementModal
          element={selectedElement}
          onSave={handleSaveElement}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedElement(null);
          }}
        />
      )}
    </div>
  );
};

export default VideoEditor;
