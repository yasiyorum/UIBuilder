export const generateHTML = (elements, settings) => {
    let css = `
body {
  margin: 0;
  width: 100vw;
  height: 100vh;
  background-color: ${settings.backgroundColor};
  position: relative;
  overflow: hidden;
}

/* Animations */
@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes shake { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-5deg); } 75% { transform: rotate(5deg); } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes glow { 0% { box-shadow: 0 0 5px currentColor; } 50% { box-shadow: 0 0 20px currentColor; } 100% { box-shadow: 0 0 5px currentColor; } }

.anim-pulse-hover:hover { animation: pulse 0.5s infinite; }
.anim-pulse-click:active { animation: pulse 0.2s; }
.anim-pulse-load { animation: pulse 1s infinite; }

.anim-bounce-hover:hover { animation: bounce 0.5s infinite; }
.anim-bounce-click:active { animation: bounce 0.2s; }
.anim-bounce-load { animation: bounce 1s infinite; }

.anim-shake-hover:hover { animation: shake 0.5s; }
.anim-shake-click:active { animation: shake 0.2s; }
.anim-shake-load { animation: shake 2s infinite; }

.anim-fade-hover:hover { animation: fade 0.5s; }
.anim-fade-click:active { animation: fade 0.2s; }
.anim-fade-load { animation: fade 1s ease-out; }

.anim-spin-hover:hover { animation: spin 1s linear infinite; }
.anim-spin-click:active { animation: spin 0.5s linear; }
.anim-spin-load { animation: spin 2s linear infinite; }

.anim-glow-hover:hover { animation: glow 1.5s infinite; }
.anim-glow-click:active { animation: glow 0.5s; }
.anim-glow-load { animation: glow 2s infinite; }

/* Effects (Legacy support) */
.glow-effect:hover { box-shadow: 0 0 20px currentColor; z-index: 10; transition: box-shadow 0.3s; }
.click-effect:active { transform: scale(0.95); transition: transform 0.1s; }
`;

    let htmlBody = '';

    elements.forEach(el => {
        const { id, name, type, x, y, width, height, style, glowOnHover, clickEffect, animationType, animationTrigger, content } = el;

        // CSS Style Generation
        let styleObj = { ...style };
        let extraStyles = '';

        // Handle Triangle Styles specifically
        if (type === 'triangle') {
            styleObj.width = '0';
            styleObj.height = '0';
            styleObj.backgroundColor = 'transparent';
            styleObj.borderLeft = `${width / 2}px solid transparent`;
            styleObj.borderRight = `${width / 2}px solid transparent`;
            styleObj.borderBottom = `${height}px solid ${style.backgroundColor || '#000000'}`;
            // Remove standard border/bg props from styleObj to avoid conflicts
            delete styleObj.border;
            delete styleObj.borderRadius;
            delete styleObj.borderWidth;
            delete styleObj.borderColor;
            delete styleObj.borderStyle;
        } else if (type === 'text') {
            // styleObj.display = 'flex'; // Removed to allow wrapping
            // styleObj.alignItems = 'center'; 
            styleObj.whiteSpace = 'pre-wrap';
            styleObj.wordWrap = 'break-word';
            if (!styleObj.justifyContent) styleObj.textAlign = 'left';
            // Map justifyContent (flex) to textAlign (block) if needed?
            // If user used flex alignment control, we need to adapt. 
            // 'flex-start' -> 'left', 'center' -> 'center', 'flex-end' -> 'right'.
            const map = { 'flex-start': 'left', 'center': 'center', 'flex-end': 'right' };
            if (styleObj.justifyContent) styleObj.textAlign = map[styleObj.justifyContent] || 'left';
            delete styleObj.justifyContent; // Remove flex prop
            delete styleObj.alignItems;
            delete styleObj.display;
        }

        const styleString = Object.entries(styleObj)
            .map(([k, v]) => `${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${v}`)
            .join('; ');

        // Position styles
        let xVal = x;
        let wVal = width;
        let xUnit = 'px';
        let wUnit = 'px';

        if (settings.layoutMode === 'responsive') {
            xVal = (x / settings.width * 100).toFixed(2);
            wVal = (width / settings.width * 100).toFixed(2);
            xUnit = '%';
            wUnit = '%';
        }

        const posStyles = `position: absolute; left: ${xVal}${xUnit}; top: ${y}px; width: ${type === 'triangle' ? 0 : wVal}${type === 'triangle' ? '' : wUnit}; height: ${type === 'triangle' ? 0 : height}px;`;

        // Animation Classes
        const classes = [];
        if (glowOnHover) classes.push('glow-effect'); // Legacy
        if (clickEffect) classes.push('click-effect'); // Legacy

        if (animationType && animationType !== 'none') {
            const trigger = animationTrigger || 'hover';
            classes.push(`anim-${animationType}-${trigger}`);
        }

        const classAttr = classes.length > 0 ? `class="${classes.join(' ')}"` : '';
        const finalStyle = `style="${posStyles} ${styleString}"`;

        if (type === 'button') {
            htmlBody += `<button id="${name || id}" ${classAttr} ${finalStyle}>${content || name || 'Button'}</button>\n`;
        } else if (type === 'image') {
            const imgSrc = el.src || "placeholder.png";
            htmlBody += `<img id="${name || id}" ${classAttr} src="${imgSrc}" ${finalStyle} alt="${name}" />\n`;
        } else if (type === 'text') {
            htmlBody += `<div id="${name || id}" ${classAttr} ${finalStyle}>${content || name || 'Text'}</div>\n`;
        } else if (type === 'input') {
            htmlBody += `<input id="${name || id}" type="${el.inputType || 'text'}" placeholder="${el.placeholder || ''}" ${classAttr} ${finalStyle} value="${content || ''}">\n`;
        } else if (type === 'textarea') {
            htmlBody += `<textarea id="${name || id}" placeholder="${el.placeholder || ''}" ${classAttr} ${finalStyle}>${content || ''}</textarea>\n`;
        } else if (type === 'checkbox') {
            const checkedAttr = (el.checked) ? 'checked' : '';
            htmlBody += `<input type="checkbox" id="${name || id}" ${checkedAttr} ${classAttr} ${finalStyle}>\n`;
        } else {
            // Box, Circle, Triangle, etc.
            htmlBody += `<div id="${name || id}" ${classAttr} ${finalStyle}></div>\n`;
        }
    });

    return `
<!DOCTYPE html>
<html>
<head>
<style>
${css}
</style>
</head>
<body>
${htmlBody}
</body>
</html>`;
};

export const generatePython = (elements, settings) => {
    let code = `import tkinter as tk
from tkinter import messagebox

def on_click(widget_id):
    print(f"Clicked: {widget_id}")

root = tk.Tk()
root.geometry("${settings.width}x${settings.height}")
root.configure(bg='${settings.backgroundColor}')
root.title("Generated UI")

# Elements
`;

    elements.forEach(el => {
        const { name, type, x, y, width, height, style } = el;
        const bg = style.backgroundColor || '#ffffff';
        const fg = style.color || '#000000';
        const varName = name.replace(/[^a-zA-Z0-9_]/g, '_'); // Sanitize name

        if (type === 'button') {
            code += `
${varName} = tk.Button(root, text="${name}", bg="${bg}", fg="${fg}", command=lambda: on_click("${name}"))
${varName}.place(x=${x}, y=${y}, width=${width}, height=${height})
`;
        } else if (type === 'image') {
            code += `
# Placeholder for image: ${name}
${varName}_label = tk.Label(root, text="[Image: ${name}]", bg="${bg}")
${varName}_label.place(x=${x}, y=${y}, width=${width}, height=${height})
`;
        } else {
            // Generic Frame
            code += `
${varName} = tk.Frame(root, bg="${bg}")
${varName}.place(x=${x}, y=${y}, width=${width}, height=${height})
`;
        }
    });

    code += `
root.mainloop()
`;
    return code;
};

export const generateKotlin = (elements, settings) => {
    let code = `
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material.Button
import androidx.compose.material.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

// Helper to parse hex color
fun Color.Companion.fromHex(hex: String): Color {
    return Color(android.graphics.Color.parseColor(hex))
}

@Composable
fun GeneratedScreen() {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Color.fromHex("${settings.backgroundColor}"))
    ) {
`;

    elements.forEach(el => {
        const { name, type, x, y, width, height, style } = el;
        const bg = style.backgroundColor || "#FFFFFF";

        if (type === 'button') {
            code += `
        Button(
            onClick = { /* TODO: Handle ${name} click */ },
            modifier = Modifier
                .offset(x = ${x}.dp, y = ${y}.dp)
                .size(width = ${width}.dp, height = ${height}.dp)
        ) {
            Text(text = "${name}")
        }
`;
        } else {
            code += `
        Box(
            modifier = Modifier
                .offset(x = ${x}.dp, y = ${y}.dp)
                .size(width = ${width}.dp, height = ${height}.dp)
                .background(Color.fromHex("${bg}"))
        )
`;
        }
    });

    code += `
    }
}
`;
    return code;
}
