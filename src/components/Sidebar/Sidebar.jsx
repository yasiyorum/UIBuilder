import React, { useState } from 'react';
import { Square, Circle, Image, MousePointer2, Download, Triangle, Type, Menu, ArrowLeftFromLine, ArrowRightFromLine, TextCursor, FileText, CheckSquare } from 'lucide-react';
import { useEditorStore } from '../../store/EditorContext';
import { generateHTML, generatePython, generateKotlin } from '../../utils/codeGenerator';


const DraggableItem = ({ type, icon: Icon, label, defaultProps, onAdd, isCollapsed }) => {
    const handleDragStart = (e) => {
        e.dataTransfer.setData('elementType', type);
        e.dataTransfer.effectAllowed = 'copy';
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            onClick={() => onAdd(type, defaultProps)}
            className="flex-center"
            title={label}
            style={{
                flexDirection: isCollapsed ? 'row' : 'column',
                width: isCollapsed ? '40px' : '80px',
                height: isCollapsed ? '40px' : '80px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                cursor: 'grab',
                gap: '8px',
                border: '1px solid transparent',
                transition: 'all 0.2s',
                position: 'relative'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            }}
        >
            <Icon size={isCollapsed ? 20 : 24} color="var(--primary)" />
            {!isCollapsed && <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</span>}
        </div>
    );
};

const Sidebar = () => {
    const { elements, canvasSettings, addElement, t } = useEditorStore();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleExport = (lang) => {
        let code = '';
        let ext = '';
        let type = 'text/plain';

        switch (lang) {
            case 'html':
                code = generateHTML(elements, canvasSettings);
                ext = 'html';
                type = 'text/html';
                break;
            case 'python':
                code = generatePython(elements, canvasSettings);
                ext = 'py';
                break;
            case 'kotlin':
                code = generateKotlin(elements, canvasSettings);
                ext = 'kt';
                break;
            default: return;
        }

        const blob = new Blob([code], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ui_export.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleAdd = (type, defaultProps) => {
        // Add to center of visible canvas (approximate)
        addElement(type, { ...defaultProps, x: canvasSettings.width / 2 - 50, y: canvasSettings.height / 2 - 50 });
    };

    return (
        <div className="glass-panel"
            style={{
                width: isCollapsed ? '70px' : '250px',
                height: '100%',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width 0.3s ease'
            }}>

            {/* Header / Toggle */}
            <div className="flex-center" style={{ gap: '10px', marginTop: 0, justifyContent: isCollapsed ? 'center' : 'space-between', marginBottom: '20px' }}>
                {!isCollapsed && (
                    <div className="flex-center" style={{ gap: '10px' }}>
                        <MousePointer2 size={24} color="var(--primary)" />
                        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>UI Builder</h2>
                    </div>
                )}
                <button onClick={() => setIsCollapsed(!isCollapsed)} style={{ background: 'none', border: 'none', padding: 5, cursor: 'pointer', color: 'var(--text-muted)' }}>
                    {isCollapsed ? <ArrowRightFromLine size={20} /> : <ArrowLeftFromLine size={20} />}
                </button>
            </div>

            <div style={{ overflowY: 'auto', overflowX: 'hidden' }}>
                {/* Basic Shapes */}
                <div style={{ marginTop: '10px' }}>
                    {!isCollapsed && <h4 style={{ margin: '0 0 10px 0', color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>{t('Basic Shapes')}</h4>}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                        <DraggableItem isCollapsed={isCollapsed} type="box" label={t('Box')} icon={Square} defaultProps={{ style: { borderRadius: '0px' } }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="circle" label={t('Circle')} icon={Circle} defaultProps={{ style: { borderRadius: '50%' } }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="triangle" label={t('Triangle')} icon={Triangle} defaultProps={{ width: 100, height: 100, style: { backgroundColor: '#3b82f6' } }} onAdd={handleAdd} />
                    </div>
                </div>

                {/* Controls */}
                <div style={{ marginTop: '20px' }}>
                    {!isCollapsed && <h4 style={{ margin: '0 0 10px 0', color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>{t('Controls')}</h4>}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                        <DraggableItem isCollapsed={isCollapsed} type="button" label={t('Button')} icon={Square} defaultProps={{ name: 'Button', style: { borderRadius: '6px', textAlign: 'center' } }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="image" label={t('Image')} icon={Image} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="text" label={t('Text')} icon={Type} defaultProps={{ name: 'Double click to edit', width: 120, height: 30, style: { color: '#ffffff', backgroundColor: 'transparent' } }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="input" label={t('Input')} icon={TextCursor} defaultProps={{ name: 'Input', width: 200, height: 40, style: { backgroundColor: '#ffffff', color: '#000000', borderRadius: '4px', border: '1px solid #cccccc', fontSize: '14px', padding: '0 8px' }, placeholder: 'Enter text...' }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="textarea" label={t('Text Area')} icon={FileText} defaultProps={{ name: 'Text Area', width: 250, height: 100, style: { backgroundColor: '#ffffff', color: '#000000', borderRadius: '4px', border: '1px solid #cccccc', fontSize: '14px', padding: '8px' }, placeholder: 'Enter details...' }} onAdd={handleAdd} />
                        <DraggableItem isCollapsed={isCollapsed} type="checkbox" label={t('Checkbox')} icon={CheckSquare} defaultProps={{ name: 'Checkbox', width: 20, height: 20, style: { accentColor: '#3b82f6' } }} onAdd={handleAdd} />
                    </div>
                </div>
            </div>

            {/* Export */}
            <div style={{ marginTop: 'auto' }}>
                {!isCollapsed && <h4 style={{ margin: '0 0 10px 0', color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>{t('Export')}</h4>}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button onClick={() => handleExport('html')} title="Export HTML" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: isCollapsed ? '10px' : '10px 15px' }}>
                        <Download size={16} /> {!isCollapsed && t('HTML / CSS')}
                    </button>
                    <button onClick={() => handleExport('python')} title="Export Python" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: isCollapsed ? '10px' : '10px 15px' }}>
                        <Download size={16} /> {!isCollapsed && t('Python')}
                    </button>
                    <button onClick={() => handleExport('kotlin')} title="Export Kotlin" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: isCollapsed ? '10px' : '10px 15px' }}>
                        <Download size={16} /> {!isCollapsed && t('Kotlin')}
                    </button>
                </div>
            </div>

            {!isCollapsed && (
                <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                        Elements: {elements.length}
                    </p>
                </div>
            )}
        </div>
    );
};

export default Sidebar;
