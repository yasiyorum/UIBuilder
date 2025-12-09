import React, { useState, useEffect } from 'react';
import { useEditorStore } from '../../store/EditorContext';

export const ElementRenderer = ({ element, isSelected, onSelect, scale = 1, previewMode = false, setGuides }) => {
    const { updateElement, updateElements, elements, selectedIds } = useEditorStore();
    const snapLinesRef = React.useRef(null);
    const { id, type, x, y, width, height, style, name, src, content } = element;

    const handleDragStart = (e) => {
        e.stopPropagation();

        let draggingIds = [];
        // Determine what we are dragging
        if (e.shiftKey) {
            onSelect(id, true);
            draggingIds = [...selectedIds, id];
        } else if (isSelected) {
            draggingIds = [...selectedIds];
        } else {
            onSelect(id);
            draggingIds = [id];
        }
        draggingIds = [...new Set(draggingIds)];

        const startX = e.clientX;
        const startY = e.clientY;
        const startLeft = x;
        const startTop = y;

        // Capture initial positions of ALL dragged elements to apply delta relatively
        const initialPositions = {};
        elements.forEach(el => {
            if (draggingIds.includes(el.id)) {
                initialPositions[el.id] = { x: el.x, y: el.y };
            }
        });

        // Calculate Snap Lines (excluding ALL dragged elements so we don't snap to ourselves)
        if (setGuides) {
            const others = elements.filter(el => !draggingIds.includes(el.id));
            snapLinesRef.current = { vertical: [], horizontal: [] };
            others.forEach(el => {
                snapLinesRef.current.vertical.push(el.x);
                snapLinesRef.current.vertical.push(el.x + el.width / 2);
                snapLinesRef.current.vertical.push(el.x + el.width);

                snapLinesRef.current.horizontal.push(el.y);
                snapLinesRef.current.horizontal.push(el.y + el.height / 2);
                snapLinesRef.current.horizontal.push(el.y + el.height);
            });
        }

        let lastX = startLeft;
        let lastY = startTop;
        let hasMoved = false;

        const handleMouseMove = (moveEvent) => {
            hasMoved = true;
            const deltaX = (moveEvent.clientX - startX) / scale;
            const deltaY = (moveEvent.clientY - startY) / scale;

            // Tentative new position for the "Leader" element (the one under the mouse)
            let nextX = startLeft + deltaX;
            let nextY = startTop + deltaY;

            // Snapping Logic (Applied to Leader)
            if (setGuides && snapLinesRef.current) {
                const SNAP_DIST = 5;
                const newGuides = [];

                // Vertical Snap
                const vTargets = [
                    { pos: nextX, offset: 0 },
                    { pos: nextX + width / 2, offset: width / 2 },
                    { pos: nextX + width, offset: width }
                ];
                let snappedX = false;
                for (const target of vTargets) {
                    if (snappedX) break;
                    for (const line of snapLinesRef.current.vertical) {
                        if (Math.abs(target.pos - line) < SNAP_DIST) {
                            nextX = line - target.offset;
                            snappedX = true;
                            newGuides.push({ type: 'vertical', pos: line });
                            break;
                        }
                    }
                }

                // Horizontal Snap
                const hTargets = [
                    { pos: nextY, offset: 0 },
                    { pos: nextY + height / 2, offset: height / 2 },
                    { pos: nextY + height, offset: height }
                ];
                let snappedY = false;
                for (const target of hTargets) {
                    if (snappedY) break;
                    for (const line of snapLinesRef.current.horizontal) {
                        if (Math.abs(target.pos - line) < SNAP_DIST) {
                            nextY = line - target.offset;
                            snappedY = true;
                            newGuides.push({ type: 'horizontal', pos: line });
                            break;
                        }
                    }
                }
                setGuides(newGuides);
            }

            // Calculate the FINAL delta based on where the leader ended up (after snapping)
            const finalDeltaX = nextX - startLeft;
            const finalDeltaY = nextY - startTop;

            // Update last pos for reference (though logic uses initialPositions)
            lastX = nextX;
            lastY = nextY;

            // Update all selected elements
            const updates = [];
            draggingIds.forEach(pid => {
                const init = initialPositions[pid];
                if (init) {
                    updates.push({
                        id: pid,
                        updates: { x: init.x + finalDeltaX, y: init.y + finalDeltaY }
                    });
                }
            });
            updateElements(updates, false); // false = Don't save to history yet
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            if (setGuides) setGuides([]);

            if (hasMoved) {
                const updates = [];
                const finalDeltaX = lastX - startLeft;
                const finalDeltaY = lastY - startTop;
                draggingIds.forEach(pid => {
                    const init = initialPositions[pid];
                    if (init) {
                        updates.push({
                            id: pid,
                            updates: { x: init.x + finalDeltaX, y: init.y + finalDeltaY }
                        });
                    }
                });
                updateElements(updates, true); // Save to history
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleResizeStart = (e, direction) => {
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = width;
        const startHeight = height;
        const startLeft = x;
        const startTop = y;

        let lastUpdates = {};
        let hasMoved = false;

        const handleMouseMove = (moveEvent) => {
            hasMoved = true;
            const deltaX = (moveEvent.clientX - startX) / scale;
            const deltaY = (moveEvent.clientY - startY) / scale;

            let newWidth = startWidth;
            let newHeight = startHeight;
            let newX = startLeft;
            let newY = startTop;

            // Directions
            if (direction.includes('e')) {
                newWidth = Math.max(20, startWidth + deltaX);
            }
            if (direction.includes('s')) {
                newHeight = Math.max(20, startHeight + deltaY);
            }
            if (direction.includes('w')) {
                const w = Math.max(20, startWidth - deltaX);
                newWidth = w;
                newX = startLeft + (startWidth - w); // Only shift X if width actually changed (clamped)
            }
            if (direction.includes('n')) {
                const h = Math.max(20, startHeight - deltaY);
                newHeight = h;
                newY = startTop + (startHeight - h);
            }

            lastUpdates = {
                x: newX,
                y: newY,
                width: newWidth,
                height: newHeight
            };

            updateElement(id, lastUpdates, false);
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            if (hasMoved) {
                updateElement(id, lastUpdates, true);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleRotateStart = (e) => {
        e.stopPropagation();

        if (!e.target.parentElement) return;
        const rect = e.target.parentElement.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const startRotation = element.rotation || 0;
        const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);

        let lastRotation = startRotation;

        const handleMouseMove = (moveEvent) => {
            const currentAngle = Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX);
            const deltaAngle = (currentAngle - startAngle) * (180 / Math.PI);

            let newRotation = startRotation + deltaAngle;

            if (moveEvent.shiftKey) {
                newRotation = Math.round(newRotation / 45) * 45;
            }

            lastRotation = newRotation;
            updateElement(id, { rotation: newRotation }, false);
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            updateElement(id, { rotation: lastRotation }, true);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const baseStyle = {
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        cursor: previewMode ? 'default' : (isSelected ? 'move' : 'pointer'), // Show move cursor if selected
        boxSizing: 'border-box',
        // Selection uses outline so it doesn't mess with user's border
        outline: (isSelected && !previewMode) ? '2px solid #3b82f6' : 'none',
        border: style.border || 'none',
        boxShadow: style.boxShadow || 'none',
        transition: 'box-shadow 0.2s, border 0.2s, outline 0.2s',
        transform: `rotate(${element.rotation || 0}deg)`,
        ...style
    };

    if (type === 'circle') {
        baseStyle.borderRadius = '50%';
    } else if (type === 'button') {
        baseStyle.display = 'flex';
        baseStyle.alignItems = 'center';
        baseStyle.justifyContent = 'center';
    } else if (type === 'triangle') {
        baseStyle.backgroundColor = 'transparent';
        baseStyle.border = 'none';
        baseStyle.boxShadow = 'none';
    }

    // Text no longer uses flex by default to allow textAlign to work on the block content.

    // Handle styles
    const handleStyle = {
        position: 'absolute',
        width: '10px',
        height: '10px',
        backgroundColor: '#fff',
        border: '1px solid #3b82f6',
        borderRadius: '50%',
        zIndex: 10
    };

    return (
        <div
            style={baseStyle}
            onMouseDown={!previewMode ? handleDragStart : undefined}
            onClick={(e) => {
                e.stopPropagation();
            }}
        >
            {/* Content Rendering */}
            {type === 'triangle' && (
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
                    <polygon
                        points="50,0 0,100 100,100"
                        fill={style.backgroundColor || '#3b82f6'}
                        stroke={style.borderColor || 'transparent'}
                        strokeWidth={(parseInt(style.borderWidth) || 0) * (100 / width)}
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            )}
            {type === 'button' && (content || name)}
            {type === 'text' && (
                <div style={{
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    whiteSpace: 'pre-wrap', // Allow wrapping
                    wordBreak: 'break-word', // Break long words
                    display: 'block'
                }}>
                    {content || name || 'Text'}
                </div>
            )}
            {type === 'image' && (
                <img
                    src={src || 'https://via.placeholder.com/150'}
                    alt="element"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none', display: 'block' }}
                    draggable={false}
                />
            )}
            {type === 'input' && (
                <input
                    type={element.inputType || 'text'}
                    placeholder={element.placeholder || 'Text input'}
                    value={content || ''}
                    readOnly={!previewMode}
                    onChange={(e) => previewMode && updateElement(id, { content: e.target.value }, false)}
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        background: 'transparent',
                        outline: 'none',
                        pointerEvents: previewMode ? 'auto' : 'none',
                        color: 'inherit',
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        padding: 0
                    }}
                />
            )}
            {type === 'textarea' && (
                <textarea
                    placeholder={element.placeholder || 'Text area'}
                    value={content || ''}
                    readOnly={!previewMode}
                    onChange={(e) => previewMode && updateElement(id, { content: e.target.value }, false)}
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        background: 'transparent',
                        outline: 'none',
                        pointerEvents: previewMode ? 'auto' : 'none',
                        resize: 'none',
                        color: 'inherit',
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        padding: 0
                    }}
                />
            )}
            {type === 'checkbox' && (
                <input
                    type="checkbox"
                    checked={element.checked || false}
                    readOnly={!previewMode}
                    onChange={(e) => previewMode && updateElement(id, { checked: e.target.checked }, false)}
                    style={{
                        width: '100%',
                        height: '100%',
                        pointerEvents: previewMode ? 'auto' : 'none',
                        margin: 0,
                        cursor: 'inherit'
                    }}
                />
            )}

            {isSelected && (
                <>
                    {/* Corners */}
                    <div style={{ ...handleStyle, top: '-5px', left: '-5px', cursor: 'nw-resize' }} onMouseDown={(e) => handleResizeStart(e, 'nw')} />
                    <div style={{ ...handleStyle, top: '-5px', right: '-5px', cursor: 'ne-resize' }} onMouseDown={(e) => handleResizeStart(e, 'ne')} />
                    <div style={{ ...handleStyle, bottom: '-5px', left: '-5px', cursor: 'sw-resize' }} onMouseDown={(e) => handleResizeStart(e, 'sw')} />
                    <div style={{ ...handleStyle, bottom: '-5px', right: '-5px', cursor: 'se-resize' }} onMouseDown={(e) => handleResizeStart(e, 'se')} />

                    {/* Sides */}
                    <div style={{ ...handleStyle, top: '50%', right: '-5px', cursor: 'e-resize', transform: 'translateY(-50%)' }} onMouseDown={(e) => handleResizeStart(e, 'e')} />
                    <div style={{ ...handleStyle, bottom: '-5px', left: '50%', cursor: 's-resize', transform: 'translateX(-50%)' }} onMouseDown={(e) => handleResizeStart(e, 's')} />

                    {/* Rotation Handle */}
                    <div
                        style={{ ...handleStyle, top: '-25px', left: '50%', transform: 'translateX(-50%)', cursor: 'pointer', backgroundColor: '#fff' }}
                        onMouseDown={handleRotateStart}
                    >
                        <div style={{ position: 'absolute', width: '1px', height: '15px', backgroundColor: '#3b82f6', top: '10px', left: '50%', transform: 'translateX(-50%)' }} />
                    </div>
                </>
            )}
        </div>
    );
}
