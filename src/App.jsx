import React from 'react';
import './App.css';
import { Layout } from 'lucide-react';
import { EditorProvider, useEditorStore } from './store/EditorContext';
import Canvas from './components/Canvas/Canvas';
import Sidebar from './components/Sidebar/Sidebar';
import Inspector from './components/Inspector/Inspector';
import TopBar from './components/TopBar/TopBar';
import Tour from './components/Tour/Tour';

const EditorLayout = () => {
  const { previewMode } = useEditorStore();

  return (
    <div className="app-container">
      {/* Sidebar */}
      {!previewMode && <Sidebar />}

      {/* Canvas Area */}
      <div style={{ flex: 1, backgroundColor: 'var(--bg-canvas)', position: 'relative', overflow: 'hidden' }}>
        <TopBar />
        <Canvas />
      </div>

      {/* Property Inspector */}
      {!previewMode && <Inspector />}

      <Tour />
    </div>
  );
};

function App() {
  return (
    <EditorProvider>
      <EditorLayout />
    </EditorProvider>
  );
}

export default App;
