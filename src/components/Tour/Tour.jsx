import React, { useState, useEffect } from 'react';
import { X, Globe } from 'lucide-react';
import { useEditorStore } from '../../store/EditorContext';

const Tour = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const { language, setLanguage } = useEditorStore();

    useEffect(() => {
        const completed = localStorage.getItem('tour_completed_v1');
        if (!completed) {
            setIsVisible(true);
        }
    }, []);

    const content = {
        en: [
            {
                title: 'Welcome to UI Builder',
                content: 'Design beautiful interfaces with ease. Drag elements, customize properties, and export your code.',
                position: 'center'
            },
            {
                title: 'Component Library',
                content: 'Drag elements from the Sidebar to the canvas. We have basic shapes, buttons, inputs, and more.',
                position: 'left'
            },
            {
                title: 'Canvas Area',
                content: 'This is where you design. Move, resize, and arrange your elements. Use the grid to align perfectly.',
                position: 'center'
            },
            {
                title: 'Properties Panel',
                content: 'Select an element to customize its style, layout, and animations. Change colors, fonts, and more.',
                position: 'right'
            },
            {
                title: 'Top Bar',
                content: 'Undo/Redo your changes, switch themes, change language, and Save/Load your projects.',
                position: 'top'
            },
            {
                title: 'Ready to Build?',
                content: 'Start creating amazing UIs now! You can export your code to HTML, Python, or Kotlin.',
                position: 'center'
            }
        ],
        tr: [
            {
                title: 'UI Builder\'a Hoşgeldiniz',
                content: 'Kolayca güzel arayüzler tasarlayın. Öğeleri sürükleyin, özellikleri özelleştirin ve kodunuzu dışa aktarın.',
                position: 'center'
            },
            {
                title: 'Bileşen Kütüphanesi',
                content: 'Sol menüden öğeleri tuvale sürükleyin. Temel şekiller, butonlar, girdiler ve daha fazlası mevcut.',
                position: 'left'
            },
            {
                title: 'Çizim Alanı (Tuval)',
                content: 'Tasarım yaptığınız yer burasıdır. Öğeleri taşıyın, yeniden boyutlandırın ve düzenleyin.',
                position: 'center'
            },
            {
                title: 'Özellikler Paneli',
                content: 'Stilini, düzenini ve animasyonlarını özelleştirmek için bir öğe seçin. Renkleri, yazı tiplerini ve daha fazlasını değiştirin.',
                position: 'right'
            },
            {
                title: 'Üst Menü',
                content: 'Değişiklikleri Geri/İleri alın, temayı değiştirin, dili ayarlayın ve projelerinizi Kaydedin/Yükleyin.',
                position: 'top'
            },
            {
                title: 'Başlamaya Hazır mısınız?',
                content: 'Hemen harika arayüzler oluşturmaya başlayın! Kodunuzu HTML, Python veya Kotlin olarak dışa aktarabilirsiniz.',
                position: 'center'
            }
        ]
    };

    const steps = content[language] || content.en;
    const step = steps[currentStep];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            handleClose();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleClose = () => {
        setIsVisible(false);
        localStorage.setItem('tour_completed_v1', 'true');
    };

    if (!isVisible) return null;

    // Position logic
    let style = {
        position: 'fixed',
        zIndex: 9999,
        background: 'var(--bg-panel)',
        border: '1px solid var(--border-light)',
        borderRadius: '12px',
        padding: '24px',
        width: '320px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        color: 'var(--text-main)',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        backdropFilter: 'blur(10px)'
    };

    if (step.position === 'center') {
        style.top = '50%';
        style.left = '50%';
        style.transform = 'translate(-50%, -50%)';
    } else if (step.position === 'left') {
        style.top = '50%';
        style.left = '270px'; // Next to sidebar width (250px) + 20px
        style.transform = 'translate(0, -50%)';
    } else if (step.position === 'right') {
        style.top = '50%';
        style.right = '320px'; // Next to inspector width (300px) + 20px
        style.transform = 'translate(0, -50%)';
    } else if (step.position === 'top') {
        style.top = '90px'; // Below TopBar height (~60px) + 30px
        style.left = '50%';
        style.transform = 'translate(-50%, 0)';
    }

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }}>
            <div style={style}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary)' }}>{step.title}</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <button onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px' }}>
                            <Globe size={16} /> {language.toUpperCase()}
                        </button>
                        <button onClick={handleClose} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', cursor: 'pointer' }}>
                            <X size={20} />
                        </button>
                    </div>
                </div>
                <p style={{ lineHeight: 1.6, color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.95rem' }}>
                    {step.content}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button onClick={handleClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer', padding: '0' }}>
                        {language === 'tr' ? 'Atla' : 'Skip'}
                    </button>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {currentStep > 0 && (
                            <button onClick={handlePrev} style={{ padding: '8px 16px', borderRadius: '6px', background: 'var(--bg-app)', border: '1px solid var(--border-light)', cursor: 'pointer' }}>
                                {language === 'tr' ? 'Geri' : 'Back'}
                            </button>
                        )}
                        <button onClick={handleNext} style={{ padding: '8px 16px', borderRadius: '6px', background: 'var(--primary)', color: '#fff', border: 'none', cursor: 'pointer' }}>
                            {currentStep === steps.length - 1 ? (language === 'tr' ? 'Bitir' : 'Finish') : (language === 'tr' ? 'İleri' : 'Next')}
                        </button>
                    </div>
                </div>
                {/* Dots */}
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '20px' }}>
                    {steps.map((_, i) => (
                        <div key={i} style={{
                            width: i === currentStep ? '24px' : '8px',
                            height: '8px',
                            borderRadius: '4px',
                            background: i === currentStep ? 'var(--primary)' : 'var(--border-light)',
                            transition: 'all 0.3s ease'
                        }} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tour;
