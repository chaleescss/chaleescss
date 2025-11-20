// modules/backgrounds.js
export default class BackgroundModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Background Image
        if (className.startsWith('bg-[url(')) {
            return this.processBackgroundImage(className);
        }
        
        // Background Gradients
        if (className.startsWith('bg-gradient-')) {
            return this.processGradient(className);
        }
        
        // Gradient Stops
        if (className.startsWith('from-') || className.startsWith('via-') || className.startsWith('to-')) {
            return this.processGradientStops(className);
        }
        
        // Background Size
        if (className.startsWith('bg-')) {
            return this.processBackgroundUtilities(className);
        }
        
        return false;
    }
    
    processBackgroundImage(className) {
        // Extract URL from bg-[url(...)]
        const match = className.match(/bg-\[url\((['"]?)(.+?)\1\)\]/);
        if (match) {
            const url = match[2];
            this.core.addRule(className, `background-image: url('${url}');`);
            return true;
        }
        return false;
    }
    
    processGradient(className) {
        const gradients = {
            'bg-gradient-to-t': 'background-image: linear-gradient(to top, var(--gradient-stops));',
            'bg-gradient-to-tr': 'background-image: linear-gradient(to top right, var(--gradient-stops));',
            'bg-gradient-to-r': 'background-image: linear-gradient(to right, var(--gradient-stops));',
            'bg-gradient-to-br': 'background-image: linear-gradient(to bottom right, var(--gradient-stops));',
            'bg-gradient-to-b': 'background-image: linear-gradient(to bottom, var(--gradient-stops));',
            'bg-gradient-to-bl': 'background-image: linear-gradient(to bottom left, var(--gradient-stops));',
            'bg-gradient-to-l': 'background-image: linear-gradient(to left, var(--gradient-stops));',
            'bg-gradient-to-tl': 'background-image: linear-gradient(to top left, var(--gradient-stops));',
            
            // Radial gradients
            'bg-gradient-radial': 'background-image: radial-gradient(var(--gradient-stops));',
            'bg-gradient-radial-at-t': 'background-image: radial-gradient(at top, var(--gradient-stops));',
            'bg-gradient-radial-at-tr': 'background-image: radial-gradient(at top right, var(--gradient-stops));',
            'bg-gradient-radial-at-r': 'background-image: radial-gradient(at right, var(--gradient-stops));',
            'bg-gradient-radial-at-br': 'background-image: radial-gradient(at bottom right, var(--gradient-stops));',
            'bg-gradient-radial-at-b': 'background-image: radial-gradient(at bottom, var(--gradient-stops));',
            'bg-gradient-radial-at-bl': 'background-image: radial-gradient(at bottom left, var(--gradient-stops));',
            'bg-gradient-radial-at-l': 'background-image: radial-gradient(at left, var(--gradient-stops));',
            'bg-gradient-radial-at-tl': 'background-image: radial-gradient(at top left, var(--gradient-stops));',
            'bg-gradient-radial-at-center': 'background-image: radial-gradient(at center, var(--gradient-stops));',
            
            // Conic gradients
            'bg-gradient-conic': 'background-image: conic-gradient(var(--gradient-stops));',
            'bg-gradient-conic-at-t': 'background-image: conic-gradient(at top, var(--gradient-stops));',
            'bg-gradient-conic-at-center': 'background-image: conic-gradient(at center, var(--gradient-stops));',
            
            // None
            'bg-none': 'background-image: none;'
        };
        
        if (gradients[className]) {
            this.core.addRule(className, gradients[className]);
            return true;
        }
        
        return false;
    }
    
    processGradientStops(className) {
        if (className.startsWith('from-')) {
            const color = this.extractColor(className.replace('from-', ''));
            if (color) {
                this.core.addRule(className, `--gradient-from: ${color}; --gradient-stops: var(--gradient-from), var(--gradient-to, transparent);`);
                return true;
            }
        }
        
        if (className.startsWith('via-')) {
            const color = this.extractColor(className.replace('via-', ''));
            if (color) {
                this.core.addRule(className, `--gradient-stops: var(--gradient-from), ${color}, var(--gradient-to, transparent);`);
                return true;
            }
        }
        
        if (className.startsWith('to-')) {
            const color = this.extractColor(className.replace('to-', ''));
            if (color) {
                this.core.addRule(className, `--gradient-to: ${color};`);
                return true;
            }
        }
        
        return false;
    }
    
    processBackgroundUtilities(className) {
        const utilities = {
            // Background Size
            'bg-auto': 'background-size: auto;',
            'bg-cover': 'background-size: cover;',
            'bg-contain': 'background-size: contain;',
            
            // Background Position
            'bg-center': 'background-position: center;',
            'bg-top': 'background-position: top;',
            'bg-right-top': 'background-position: right top;',
            'bg-right': 'background-position: right;',
            'bg-right-bottom': 'background-position: right bottom;',
            'bg-bottom': 'background-position: bottom;',
            'bg-left-bottom': 'background-position: left bottom;',
            'bg-left': 'background-position: left;',
            'bg-left-top': 'background-position: left top;',
            
            // Background Repeat
            'bg-repeat': 'background-repeat: repeat;',
            'bg-no-repeat': 'background-repeat: no-repeat;',
            'bg-repeat-x': 'background-repeat: repeat-x;',
            'bg-repeat-y': 'background-repeat: repeat-y;',
            'bg-repeat-round': 'background-repeat: round;',
            'bg-repeat-space': 'background-repeat: space;',
            
            // Background Attachment
            'bg-fixed': 'background-attachment: fixed;',
            'bg-local': 'background-attachment: local;',
            'bg-scroll': 'background-attachment: scroll;',
            
            // Background Clip
            'bg-clip-border': 'background-clip: border-box;',
            'bg-clip-padding': 'background-clip: padding-box;',
            'bg-clip-content': 'background-clip: content-box;',
            'bg-clip-text': '-webkit-background-clip: text; background-clip: text;',
            
            // Background Origin
            'bg-origin-border': 'background-origin: border-box;',
            'bg-origin-padding': 'background-origin: padding-box;',
            'bg-origin-content': 'background-origin: content-box;'
        };
        
        if (utilities[className]) {
            this.core.addRule(className, utilities[className]);
            return true;
        }
        
        return false;
    }
    
    extractColor(value) {
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Check predefined colors
        const colors = this.core.modules?.find(m => m.constructor.name === 'ColorModule')?.colors;
        if (colors) {
            const parts = value.split('-');
            const colorName = parts[0];
            const shade = parts[1];
            
            if (colors[colorName]) {
                if (shade && colors[colorName][shade]) {
                    return colors[colorName][shade];
                }
                return colors[colorName]['500'] || null;
            }
        }
        
        // Handle special values
        if (value === 'transparent') return 'transparent';
        if (value === 'current') return 'currentColor';
        if (value === 'white') return '#ffffff';
        if (value === 'black') return '#000000';
        
        return null;
    }
}