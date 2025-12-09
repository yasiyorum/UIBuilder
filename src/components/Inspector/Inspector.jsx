import React from 'react';
import { useEditorStore } from '../../store/EditorContext';
import { Settings, Hash, PaintBucket, Layers, Move } from 'lucide-react';

const Inspector = () => {
    const { selectedId, elements, updateElement, removeElement, canvasSettings, setCanvasSettings, t } = useEditorStore();

    const selectedElement = elements.find(el => el.id === selectedId);

    if (!selectedElement) {
        return (
            <div className="glass-panel" style={{ width: '300px', height: '100%', padding: '20px', overflowY: 'auto' }}>
                <h3 className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
                    <Settings size={20} /> {t('Settings')}
                </h3>

                <div style={{ marginTop: '20px' }}>
                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('DIMENSIONS')}</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Width')}</span>
                            <input
                                type="number"
                                value={canvasSettings.width}
                                onChange={(e) => setCanvasSettings({ ...canvasSettings, width: parseInt(e.target.value) })}
                            />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Height')}</span>
                            <input
                                type="number"
                                value={canvasSettings.height}
                                onChange={(e) => setCanvasSettings({ ...canvasSettings, height: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>LAYOUT MODE</label>
                    <div style={{ marginBottom: '20px' }}>
                        <select
                            value={canvasSettings.layoutMode || 'static'}
                            onChange={(e) => setCanvasSettings({ ...canvasSettings, layoutMode: e.target.value })}
                            style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                        >
                            <option value="static">Static (Fixed Pixels)</option>
                            <option value="responsive">Responsive (Fluid %)</option>
                        </select>
                        <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                            {canvasSettings.layoutMode === 'responsive'
                                ? 'Exported elements will use % based on canvas width.'
                                : 'Exported elements will use fixed pixels.'}
                        </p>
                    </div>

                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('Background').toUpperCase()}</label>
                    <div style={{ marginBottom: '10px' }}>
                        <div className="flex-center" style={{ gap: '10px' }}>
                            <input
                                type="color"
                                value={canvasSettings.backgroundColor}
                                onChange={(e) => setCanvasSettings({ ...canvasSettings, backgroundColor: e.target.value })}
                                style={{ width: '40px', padding: '0', height: '40px', border: 'none', background: 'none' }}
                            />
                            <input
                                type="text"
                                value={canvasSettings.backgroundColor}
                                onChange={(e) => setCanvasSettings({ ...canvasSettings, backgroundColor: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '40px', color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>
                    <Layers size={32} style={{ opacity: 0.2, marginBottom: '10px' }} />
                    <p>Select an element to edit its specific properties.</p>
                </div>
            </div>
        );
    }

    const handleChange = (field, value) => {
        updateElement(selectedId, { [field]: value });
    };

    const handleStyleChange = (styleField, value) => {
        updateElement(selectedId, {
            style: {
                ...selectedElement.style,
                [styleField]: value
            }
        });
    };

    return (
        <div className="glass-panel" style={{ width: '300px', height: '100%', padding: '20px', overflowY: 'auto' }}>
            <h3 className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
                <Settings size={20} /> {t('Properties')}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>

                {/* Identity Section */}
                <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('IDENTITY')}</label>
                    <div className="flex-center" style={{ gap: '10px' }}>
                        <Hash size={16} color="var(--text-muted)" />
                        <input
                            type="text"
                            value={selectedElement.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Element Name (ID)"
                        />
                    </div>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Used in code export (e.g. #login_btn)
                    </p>
                </div>

                {/* Layout Section */}
                <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('LAYOUT')}</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>X</span>
                            <input type="number" value={selectedElement.x} onChange={(e) => handleChange('x', parseInt(e.target.value))} />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>Y</span>
                            <input type="number" value={selectedElement.y} onChange={(e) => handleChange('y', parseInt(e.target.value))} />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Width')}</span>
                            <input type="number" value={selectedElement.width} onChange={(e) => handleChange('width', parseInt(e.target.value))} />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Height')}</span>
                            <input type="number" value={selectedElement.height} onChange={(e) => handleChange('height', parseInt(e.target.value))} />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>Z-Index</span>
                            <input type="number" value={selectedElement.style.zIndex || 0} onChange={(e) => handleStyleChange('zIndex', parseInt(e.target.value))} />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Rotation')}</span>
                            <input
                                type="number"
                                value={selectedElement.rotation || 0}
                                onChange={(e) => handleChange('rotation', parseInt(e.target.value))}
                            />
                        </div>
                    </div>

                    {selectedElement.type === 'image' && (
                        <div style={{ marginTop: '10px' }}>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>Image URL</span>
                            <input
                                type="text"
                                value={selectedElement.src || ''}
                                onChange={(e) => handleChange('src', e.target.value)}
                                placeholder="https://..."
                                style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                            />
                        </div>
                    )}
                </div>

                {/* Appearance Section */}
                <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('APPEARANCE')}</label>

                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>{t('Background')}</span>
                        <div className="flex-center" style={{ gap: '10px' }}>
                            <input
                                type="color"
                                value={selectedElement.style.backgroundColor}
                                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                                style={{ width: '40px', padding: '0', height: '40px', border: 'none', background: 'none' }}
                            />
                            <input
                                type="text"
                                value={selectedElement.style.backgroundColor}
                                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>{t('Text Color')}</span>
                        <div className="flex-center" style={{ gap: '10px' }}>
                            <input
                                type="color"
                                value={selectedElement.style.color}
                                onChange={(e) => handleStyleChange('color', e.target.value)}
                                style={{ width: '40px', padding: '0', height: '40px', border: 'none', background: 'none' }}
                            />
                            <input
                                type="text"
                                value={selectedElement.style.color}
                                onChange={(e) => handleStyleChange('color', e.target.value)}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Border Width')}</span>
                            <input
                                type="number"
                                value={parseInt(selectedElement.style.borderWidth) || 0}
                                onChange={(e) => {
                                    handleStyleChange('borderWidth', `${e.target.value}px`);
                                    if (!selectedElement.style.borderStyle) handleStyleChange('borderStyle', 'solid');
                                }}
                            />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Border Color')}</span>
                            <div className="flex-center" style={{ gap: '5px' }}>
                                <input
                                    type="color"
                                    value={selectedElement.style.borderColor || '#000000'}
                                    onChange={(e) => handleStyleChange('borderColor', e.target.value)}
                                    style={{ width: '30px', padding: '0', height: '30px', border: 'none', background: 'none' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>{t('Border Radius')}</span>
                        <input
                            type="text"
                            value={selectedElement.style.borderRadius}
                            onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
                        />
                    </div>

                    <div style={{ marginBottom: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Opacity')}</span>
                            <input
                                type="number"
                                min="0" max="1" step="0.1"
                                value={selectedElement.style.opacity !== undefined ? selectedElement.style.opacity : 1}
                                onChange={(e) => handleStyleChange('opacity', parseFloat(e.target.value))}
                            />
                        </div>
                        <div>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Shadow')}</span>
                            <select
                                value={selectedElement.style.boxShadow || 'none'}
                                onChange={(e) => handleStyleChange('boxShadow', e.target.value)}
                                style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                            >
                                <option value="none">None</option>
                                <option value="0 1px 3px 0 rgba(0, 0, 0, 0.1)">Small</option>
                                <option value="0 4px 6px -1px rgba(0, 0, 0, 0.1)">Medium</option>
                                <option value="0 10px 15px -3px rgba(0, 0, 0, 0.1)">Large</option>
                                <option value="0 20px 25px -5px rgba(0, 0, 0, 0.1)">Extra Large</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Content Section (for Text/Button) */}
                {/* Content Section */}
                {(['text', 'button', 'input', 'textarea'].includes(selectedElement.type)) && (
                    <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('CONTENT')}</label>
                        <textarea
                            value={selectedElement.content !== undefined ? selectedElement.content : (selectedElement.name || '')}
                            onChange={(e) => handleChange('content', e.target.value)}
                            placeholder={['input', 'textarea'].includes(selectedElement.type) ? "Initial Value..." : "Display Text..."}
                            style={{
                                width: '100%',
                                minHeight: '60px',
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid var(--border-light)',
                                color: 'var(--text-light)',
                                padding: '8px',
                                borderRadius: '4px',
                                resize: 'vertical'
                            }}
                        />

                        {(selectedElement.type === 'input' || selectedElement.type === 'textarea') && (
                            <div style={{ marginTop: '10px' }}>
                                <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>Placeholder</span>
                                <input
                                    type="text"
                                    value={selectedElement.placeholder || ''}
                                    onChange={(e) => handleChange('placeholder', e.target.value)}
                                    style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                                />
                            </div>
                        )}

                        {selectedElement.type === 'input' && (
                            <div style={{ marginTop: '10px' }}>
                                <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>Input Type</span>
                                <select
                                    value={selectedElement.inputType || 'text'}
                                    onChange={(e) => handleChange('inputType', e.target.value)}
                                    style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                                >
                                    <option value="text">Text</option>
                                    <option value="password">Password</option>
                                    <option value="email">Email</option>
                                    <option value="number">Number</option>
                                    <option value="date">Date</option>
                                </select>
                            </div>
                        )}
                    </div>
                )}

                {/* Checkbox Settings */}
                {selectedElement.type === 'checkbox' && (
                    <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>SETTINGS</label>
                        <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={selectedElement.checked || false}
                                onChange={(e) => handleChange('checked', e.target.checked)}
                                style={{ width: 'auto' }}
                            /> Checked (Default)
                        </label>
                    </div>
                )}

                {/* Typography (Text Only) */}
                {selectedElement.type === 'text' && (
                    <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('TYPOGRAPHY')}</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                            <div>
                                <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Size')}</span>
                                <input
                                    type="number"
                                    value={parseInt(selectedElement.style.fontSize) || 16}
                                    onChange={(e) => handleStyleChange('fontSize', `${e.target.value}px`)}
                                />
                            </div>
                            <div>
                                <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Weight')}</span>
                                <select
                                    value={selectedElement.style.fontWeight || 'normal'}
                                    onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                                    style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                                >
                                    <option value="normal">{t('Normal')}</option>
                                    <option value="bold">{t('Bold')}</option>
                                    <option value="300">{t('Light')}</option>
                                    <option value="900">{t('Black')}</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <span style={{ fontSize: '10px', marginBottom: '4px', display: 'block' }}>{t('Alignment')}</span>
                            <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '2px', borderRadius: '4px' }}>
                                {[
                                    { val: 'left', label: t('Left') },
                                    { val: 'center', label: t('Center') },
                                    { val: 'right', label: t('Right') }
                                ].map(opt => (
                                    <button
                                        key={opt.val}
                                        onClick={() => handleStyleChange('textAlign', opt.val)}
                                        style={{
                                            flex: 1,
                                            border: 'none',
                                            background: (selectedElement.style.textAlign || 'left') === opt.val ? 'rgba(59, 130, 246, 0.5)' : 'transparent',
                                            color: 'var(--text-light)',
                                            cursor: 'pointer',
                                            borderRadius: '2px',
                                            fontSize: '10px',
                                            padding: '4px 0'
                                        }}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={selectedElement.style.fontStyle === 'italic'}
                                    onChange={(e) => handleStyleChange('fontStyle', e.target.checked ? 'italic' : 'normal')}
                                    style={{ width: 'auto' }}
                                /> Italic
                            </label>
                            <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={selectedElement.style.textDecoration === 'underline'}
                                    onChange={(e) => handleStyleChange('textDecoration', e.target.checked ? 'underline' : 'none')}
                                    style={{ width: 'auto' }}
                                /> Underline
                            </label>
                        </div>
                    </div>
                )}

                {/* Interactions Section */}
                <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>{t('ANIMATIONS')}</label>

                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>{t('Animations')} Type</span>
                        <select
                            value={selectedElement.animationType || 'none'}
                            onChange={(e) => handleChange('animationType', e.target.value)}
                            style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                        >
                            <option value="none">None</option>
                            <option value="glow">{t('Glow')}</option>
                            <option value="pulse">{t('Pulse')}</option>
                            <option value="bounce">{t('Bounce')}</option>
                            <option value="shake">{t('Shake')}</option>
                            <option value="fade">{t('Fade In')}</option>
                            <option value="spin">{t('Spin')}</option>
                            <option value="scale">{t('Scale Up')}</option>
                        </select>
                    </div>

                    {selectedElement.animationType && selectedElement.animationType !== 'none' && (
                        <div style={{ marginBottom: '10px' }}>
                            <span style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Trigger</span>
                            <select
                                value={selectedElement.animationTrigger || 'hover'}
                                onChange={(e) => handleChange('animationTrigger', e.target.value)}
                                style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-light)', color: 'var(--text-light)', borderRadius: '4px' }}
                            >
                                <option value="hover">{t('On Hover')}</option>
                                <option value="click">{t('On Click')}</option>
                                <option value="load">{t('On Load')}</option>
                            </select>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
                    <button
                        style={{
                            width: '100%',
                            backgroundColor: 'rgba(239, 68, 68, 0.2)',
                            color: '#ef4444',
                            borderColor: 'rgba(239, 68, 68, 0.3)',
                            opacity: !selectedId ? 0.5 : 1,
                            cursor: !selectedId ? 'not-allowed' : 'pointer'
                        }}
                        onClick={() => removeElement(selectedId)}
                        disabled={!selectedId}
                    >
                        {t('Delete')}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Inspector;
