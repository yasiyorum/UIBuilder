import React, { useRef } from 'react';
import { useEditorStore } from '../../store/EditorContext';
import { ElementRenderer } from '../Elements/ElementRenderer';

const Canvas = () => {
    const { elements, selectedId, selectedIds, selectElement, updateElement, canvasSettings, addElement, previewMode } = useEditorStore();
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [scale, setScale] = React.useState(1);
    const [guides, setGuides] = React.useState([]);

    React.useEffect(() => {
        const handleResize = () => {
            if (!containerRef.current) return;
            const { width: containerWidth, height: containerHeight } = containerRef.current.getBoundingClientRect();
            const padding = 80; // 40px each side

            const availableWidth = containerWidth - padding;
            const availableHeight = containerHeight - padding;

            const scaleX = availableWidth / canvasSettings.width;
            const scaleY = availableHeight / canvasSettings.height;

            // Fitting logic: fit entirely within container
            const newScale = Math.min(scaleX, scaleY, 1); // Max scale 1 (don't pixelate if screen is huge)
            setScale(newScale); // Actually user might want zoom, but auto-fit is safer for "1920x1080" request
        };

        const observer = new ResizeObserver(handleResize);
        if (containerRef.current) observer.observe(containerRef.current);

        // Also trigger when canvas settings change
        handleResize();

        return () => observer.disconnect();
    }, [canvasSettings.width, canvasSettings.height]);




    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const onDrop = (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('elementType');
        if (type) {
            // Calculate coordinate in the SCALED canvas space
            const rect = canvasRef.current.getBoundingClientRect();

            // e.clientX is raw screen coord. rect.left is also raw screen coord.
            // The difference is visual pixels. We need to divide by scale to get "Internal" boolean coordinates.
            const x = (e.clientX - rect.left) / scale - 50;
            const y = (e.clientY - rect.top) / scale - 50;

            addElement(type, { x, y });
        }
    };

    return (
        <div
            ref={containerRef}
            className="flex-center"
            style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#121418',
                overflow: 'hidden', // Hide scrollbars since we are scaling to fit
                padding: '0px'
            }}
            onClick={(e) => {
                if (e.target === containerRef.current || e.target === canvasRef.current) {
                    selectElement(null);
                }
            }}
        >
            <div
                ref={canvasRef}
                style={{
                    width: canvasSettings.width,
                    height: canvasSettings.height,
                    backgroundColor: canvasSettings.backgroundColor,
                    position: 'relative',
                    boxShadow: '0 0 40px rgba(0,0,0,0.5)',
                    transform: `scale(${scale})`,
                    // transformOrigin: 'center center', // Default
                    transition: 'transform 0.2s ease, width 0.3s ease, height 0.3s ease',
                }}
                onDragOver={!previewMode ? handleDragOver : undefined}
                onDrop={!previewMode ? onDrop : undefined}
            >
                {/* Guides Overlay */}
                {guides.map((guide, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            backgroundColor: '#ff00ff',
                            pointerEvents: 'none',
                            zIndex: 9999,
                            ...(guide.type === 'vertical'
                                ? { left: guide.pos, top: 0, bottom: 0, width: '1px' }
                                : { top: guide.pos, left: 0, right: 0, height: '1px' }
                            )
                        }}
                    />
                ))}



                {elements.map(el => (
                    <ElementRenderer
                        key={el.id}
                        element={el}
                        isSelected={selectedIds.includes(el.id)}
                        onSelect={!previewMode ? selectElement : undefined}
                        scale={scale}
                        previewMode={previewMode}
                        setGuides={setGuides}
                    />
                ))}
            </div>
        </div>
    );
};

export default Canvas;
