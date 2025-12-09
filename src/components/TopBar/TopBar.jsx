import React, { useRef } from 'react';
import { useEditorStore } from '../../store/EditorContext';
import { Undo, Redo, Save, FolderOpen, Sun, Moon, Globe, Eye, EyeOff } from 'lucide-react';

const TopBar = () => {
    const { undo, redo, canUndo, canRedo, saveProject, loadProject, theme, toggleTheme, language, setLanguage, t, previewMode, togglePreviewMode } = useEditorStore();
    const fileInputRef = useRef(null);

    const handleLoadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            loadProject(file);
        }
        e.target.value = ''; // Reset
    };

    const btnStyle = (enabled) => ({
        opacity: enabled ? 1 : 0.5,
        background: 'none',
        border: 'none',
        cursor: enabled ? 'pointer' : 'default',
        color: 'var(--text-light)',
        padding: '5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease'
    });

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            display: 'flex',
            gap: '15px',
            padding: '10px 20px',
            borderRadius: '12px',
            backgroundColor: 'rgba(30, 30, 30, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '1px solid var(--border-light)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
        }}>
            <button
                onClick={undo}
                disabled={!canUndo}
                style={btnStyle(canUndo)}
                title={`${t('Undo')} (Ctrl+Z)`}
                className="hover-effect"
            >
                <Undo size={18} />
            </button>
            <button
                onClick={redo}
                disabled={!canRedo}
                style={btnStyle(canRedo)}
                title={`${t('Redo')} (Ctrl+Y)`}
                className="hover-effect"
            >
                <Redo size={18} />
            </button>

            <div style={{ width: '1px', backgroundColor: 'var(--border-light)', height: '20px', margin: 'auto 0' }} />

            <button
                style={btnStyle(true)}
                title={previewMode ? t('Edit') : t('Preview')}
                className="hover-effect"
                onClick={togglePreviewMode}
            >
                {previewMode ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>

            <div style={{ width: '1px', backgroundColor: 'var(--border-light)', height: '20px', margin: 'auto 0' }} />

            {/* Save & Load */}
            <button
                style={btnStyle(true)}
                title={t('Save')}
                className="hover-effect"
                onClick={saveProject}
            >
                <Save size={18} />
            </button>
            <button
                style={btnStyle(true)}
                title={t('Load')}
                className="hover-effect"
                onClick={handleLoadClick}
            >
                <FolderOpen size={18} />
            </button>
            <div style={{ width: '1px', backgroundColor: 'var(--border-light)', height: '20px', margin: 'auto 0' }} />

            <button
                style={btnStyle(true)}
                onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')}
                title={t('Switch Language')}
                className="hover-effect"
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', fontWeight: 'bold' }}>
                    <Globe size={14} /> {language.toUpperCase()}
                </div>
            </button>

            <button
                style={btnStyle(true)}
                onClick={toggleTheme}
                title={t('Toggle Theme')}
                className="hover-effect"
            >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept=".json"
                onChange={handleFileChange}
            />
        </div>
    );
};

export default TopBar;
