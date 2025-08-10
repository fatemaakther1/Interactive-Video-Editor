import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import VideoEditor from './components/VideoEditor';
import './App.css';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <VideoEditor />
      </div>
    </DndProvider>
  );
}

export default App;
