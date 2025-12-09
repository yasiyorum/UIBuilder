import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';


// Simple UUID generator if uuid package isn't installed, though we should probably stick to simple math random for now to avoid deps
const generateId = () => 'id_' + Math.random().toString(36).substr(2, 9);

const EditorContext = createContext(null);

export const EditorProvider = ({ children }) => {
    const [elements, setElements] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const [canvasSettings, setCanvasSettings] = useState({
        width: 375, // Mobile default
        height: 812,
        backgroundColor: '#ffffff',
        name: 'Mobile View'
    });

    const [history, setHistory] = useState([[]]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [previewMode, setPreviewMode] = useState(false);

    const togglePreviewMode = useCallback(() => {
        setPreviewMode(prev => !prev);
        setSelectedId(null); // Deselect on preview
        setSelectedIds([]);
    }, []);

    const addToHistory = (newElements) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(JSON.parse(JSON.stringify(newElements)));
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    };

    const undo = useCallback(() => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setElements(history[newIndex]);
        }
    }, [history, historyIndex]);

    const redo = useCallback(() => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setElements(history[newIndex]);
        }
    }, [history, historyIndex]);



    const [theme, setTheme] = useState(localStorage.getItem('ui-theme') || 'dark');
    const [language, setLanguage] = useState(localStorage.getItem('ui-lang') || (navigator.language.startsWith('tr') ? 'tr' : 'en'));

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('ui-theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('ui-lang', language);
    }, [language]);

    const toggleTheme = useCallback(() => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    }, []);

    const translations = {
        en: {
            'LAYOUT': 'LAYOUT',
            'DIMENSIONS': 'DIMENSIONS',
            'APPEARANCE': 'APPEARANCE',
            'Rotation': 'Rotation',
            'CONTENT': 'CONTENT',
            'TYPOGRAPHY': 'TYPOGRAPHY',
            'ANIMATIONS': 'ANIMATIONS',
            'IDENTITY': 'IDENTITY',
            'Width': 'Width',
            'Height': 'Height',
            'Background': 'Background',
            'Text Color': 'Text Color',
            'Border Width': 'Border Width',
            'Border Color': 'Border Color',
            'Border Radius': 'Border Radius',
            'Opacity': 'Opacity',
            'Shadow': 'Shadow',
            'Save': 'Save Project',
            'Load': 'Load Project',
            'Undo': 'Undo',
            'Redo': 'Redo',
            'Delete': 'Delete Element',
            'Settings': 'Canvas Settings',
            'Properties': 'Properties',
            'Size': 'Size (px)',
            'Weight': 'Weight',
            'Alignment': 'Alignment',
            'Box': 'Box', 'Circle': 'Circle', 'Triangle': 'Triangle',
            'Button': 'Button', 'Image': 'Image', 'Text': 'Text',
            'Input': 'Input', 'Text Area': 'Text Area', 'Checkbox': 'Checkbox',
            'Basic Shapes': 'Basic Shapes', 'Controls': 'Controls', 'Export': 'Export',
            'HTML / CSS': 'HTML / CSS', 'Python': 'Python', 'Kotlin': 'Kotlin',
            'Normal': 'Normal', 'Bold': 'Bold', 'Light': 'Light', 'Black': 'Black',
            'Left': 'Left', 'Center': 'Center', 'Right': 'Right',
            'On Hover': 'On Hover', 'On Click': 'On Click', 'On Load': 'On Load',
            'Glow': 'Glow', 'Pulse': 'Pulse', 'Bounce': 'Bounce', 'Shake': 'Shake',
            'Fade In': 'Fade In', 'Spin': 'Spin', 'Scale Up': 'Scale Up',
            'Switch Language': 'Switch Language', 'Toggle Theme': 'Toggle Theme',
            'Preview': 'Preview', 'Edit': 'Edit',
        },
        tr: {
            'LAYOUT': 'DÜZEN',
            'DIMENSIONS': 'BOYUTLAR',
            'APPEARANCE': 'GÖRÜNÜM',
            'Rotation': 'Döndürme (Derece)',
            'CONTENT': 'İÇERİK',
            'TYPOGRAPHY': 'TİPOGRAFİ',
            'ANIMATIONS': 'ANİMASYONLAR',
            'IDENTITY': 'KİMLİK',
            'Width': 'Genişlik',
            'Height': 'Yükseklik',
            'Background': 'Arkaplan',
            'Text Color': 'Yazı Rengi',
            'Border Width': 'Kenarlık Kalınlığı',
            'Border Color': 'Kenarlık Rengi',
            'Border Radius': 'Köşe Yuvarlama',
            'Opacity': 'Opaklık',
            'Shadow': 'Gölge',
            'Save': 'Projeyi Kaydet',
            'Load': 'Proje Yükle',
            'Undo': 'Geri Al',
            'Redo': 'İleri Al',
            'Delete': 'Elementi Sil',
            'Settings': 'Tuval Ayarları',
            'Properties': 'Özellikler',
            'Size': 'Boyut (px)',
            'Weight': 'Kalınlık',
            'Alignment': 'Hizalama',
            'Box': 'Kutu', 'Circle': 'Daire', 'Triangle': 'Üçgen',
            'Button': 'Buton', 'Image': 'Resim', 'Text': 'Metin',
            'Input': 'Girdi', 'Text Area': 'Metin Alanı', 'Checkbox': 'Onay Kutusu',
            'Basic Shapes': 'Temel Şekiller', 'Controls': 'Kontroller', 'Export': 'Dışa Aktar',
            'HTML / CSS': 'HTML / CSS', 'Python': 'Python', 'Kotlin': 'Kotlin',
            'Normal': 'Normal', 'Bold': 'Kalın', 'Light': 'İnce', 'Black': 'Siyah',
            'Left': 'Sol', 'Center': 'Orta', 'Right': 'Sağ',
            'On Hover': 'Üzerine Gelince', 'On Click': 'Tıklayınca', 'On Load': 'Yüklenince',
            'Glow': 'Parıltı', 'Pulse': 'Nabız', 'Bounce': 'Zıplama', 'Shake': 'Sallama',
            'Fade In': 'Belirme', 'Spin': 'Dönme', 'Scale Up': 'Büyüme',
            'Switch Language': 'Dili Değiştir', 'Toggle Theme': 'Temayı Değiştir',
            'Preview': 'Önizleme', 'Edit': 'Düzenle',
        }
    };

    const t = useCallback((key) => {
        return translations[language][key] || key;
    }, [language]);

    const addElement = useCallback((type, defaultProps = {}) => {
        const newElement = {
            id: generateId(),
            type,
            name: `${type}_${elements.length + 1}`,
            x: 50,
            y: 50,
            width: 100,
            height: 100,
            rotation: 0,
            opacity: 1,
            style: {
                backgroundColor: '#3b82f6',
                color: '#ffffff',
                borderRadius: '0px',
                borderWidth: '0px',
                borderColor: 'transparent',
                fontSize: '16px',
                ...defaultProps.style
            },
            ...defaultProps
        };

        const nextElements = [...elements, newElement];
        setElements(nextElements);
        addToHistory(nextElements);
        setSelectedId(newElement.id);
    }, [elements, history, historyIndex]);

    const updateElement = useCallback((id, updates, saveToHistory = true) => {
        const nextElements = elements.map((el) =>
            el.id === id ? { ...el, ...updates, style: { ...el.style, ...(updates.style || {}) } } : el
        );
        setElements(nextElements);
        if (saveToHistory) {
            addToHistory(nextElements);
        }
    }, [elements, history, historyIndex]);

    const updateElements = useCallback((updatesArray, saveToHistory = true) => {
        const updatesMap = {};
        updatesArray.forEach(u => updatesMap[u.id] = u.updates);

        const nextElements = elements.map((el) =>
            updatesMap[el.id]
                ? { ...el, ...updatesMap[el.id], style: { ...el.style, ...(updatesMap[el.id].style || {}) } }
                : el
        );

        setElements(nextElements);
        if (saveToHistory) {
            addToHistory(nextElements);
        }
    }, [elements, history, historyIndex]);





    const removeElement = useCallback((id) => {
        if (!id) return;
        const nextElements = elements.filter((el) => el.id !== id);
        setElements(nextElements);
        addToHistory(nextElements);
        if (selectedId === id) setSelectedId(null);
    }, [elements, selectedId, history, historyIndex]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                e.preventDefault();
                if (e.shiftKey) {
                    redo();
                } else {
                    undo();
                }
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                e.preventDefault();
                redo();
            } else if (e.key === 'Delete' || e.key === 'Backspace') {
                if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

                if (selectedId) {
                    e.preventDefault();
                    removeElement(selectedId);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [undo, redo, selectedId, removeElement]);

    const selectElement = useCallback((id, multi = false) => {
        if (multi) {
            setSelectedIds(prev => {
                if (prev.includes(id)) {
                    const next = prev.filter(pid => pid !== id);
                    setSelectedId(next.length > 0 ? next[next.length - 1] : null);
                    return next;
                }
                setSelectedId(id);
                return [...prev, id];
            });
        } else {
            setSelectedIds(id ? [id] : []);
            setSelectedId(id);
        }
    }, []);





    const saveProject = useCallback(() => {
        const projectData = {
            elements,
            canvasSettings,
            version: '1.0'
        };
        const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ui-builder-project-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }, [elements, canvasSettings]);

    const loadProject = useCallback((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.elements && Array.isArray(data.elements)) {
                    // Reset History
                    setElements(data.elements);
                    if (data.canvasSettings) setCanvasSettings(data.canvasSettings);

                    // Reset history to this new state
                    setHistory([data.elements]);
                    setHistoryIndex(0);
                    setSelectedId(null);
                } else {
                    alert('Invalid project file');
                }
            } catch (err) {
                console.error(err);
                alert('Failed to parse project file');
            }
        };
        reader.readAsText(file);
    }, []);

    const value = {
        elements,
        selectedId,
        selectedIds,
        canvasSettings,
        setCanvasSettings,
        addElement,
        updateElement,
        updateElements,
        removeElement,
        selectElement,
        undo,
        redo,
        saveProject,
        loadProject,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < history.length - 1,
        theme,
        toggleTheme,
        language,
        setLanguage,
        t,
        previewMode,
        togglePreviewMode
    };

    return (
        <EditorContext.Provider value={value}>
            {children}
        </EditorContext.Provider>
    );
};

export const useEditorStore = () => {
    const context = useContext(EditorContext);
    if (!context) {
        throw new Error('useEditorStore must be used within an EditorProvider');
    }
    return context;
};
