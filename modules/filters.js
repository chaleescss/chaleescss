// chaleescss/modules/filters.js
export default class FilterModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Blur
        if (className.startsWith('blur')) {
            return this.processBlur(className);
        }
        
        // Brightness
        if (className.startsWith('brightness-')) {
            return this.processBrightness(className);
        }
        
        // Contrast
        if (className.startsWith('contrast-')) {
            return this.processContrast(className);
        }
        
        // Drop shadow
        if (className.startsWith('drop-shadow')) {
            return this.processDropShadow(className);
        }
        
        // Grayscale
        if (className.startsWith('grayscale')) {
            return this.processGrayscale(className);
        }
        
        // Hue rotate
        if (className.startsWith('hue-rotate-') || className.startsWith('-hue-rotate-')) {
            return this.processHueRotate(className);
        }
        
        // Invert
        if (className.startsWith('invert')) {
            return this.processInvert(className);
        }
        
        // Saturate
        if (className.startsWith('saturate-')) {
            return this.processSaturate(className);
        }
        
        // Sepia
        if (className.startsWith('sepia')) {
            return this.processSepia(className);
        }
        
        // Backdrop filters
        if (className.startsWith('backdrop-')) {
            return this.processBackdropFilter(className);
        }
        
        return false;
    }
    
    processBlur(className) {
        if (className === 'blur-none') {
            this.core.addRule(className, 'filter: blur(0);');
            return true;
        }
        
        if (className === 'blur') {
            this.core.addRule(className, 'filter: blur(8px);');
            return true;
        }
        
        const blurSizes = {
            'blur-sm': '4px',
            'blur-md': '12px',
            'blur-lg': '16px',
            'blur-xl': '24px',
            'blur-2xl': '40px',
            'blur-3xl': '64px'
        };
        
        if (blurSizes[className]) {
            this.core.addRule(className, `filter: blur(${blurSizes[className]});`);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('blur-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('blur-', ''));
            this.core.addRule(className, `filter: blur(${value});`);
            return true;
        }
        
        return false;
    }
    
    processBrightness(className) {
        const value = className.replace('brightness-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `filter: brightness(${customValue});`);
            return true;
        }
        
        // Handle percentage values
        const brightness = parseInt(value);
        if (!isNaN(brightness)) {
            this.core.addRule(className, `filter: brightness(${brightness / 100});`);
            return true;
        }
        
        return false;
    }
    
    processContrast(className) {
        const value = className.replace('contrast-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `filter: contrast(${customValue});`);
            return true;
        }
        
        // Handle percentage values
        const contrast = parseInt(value);
        if (!isNaN(contrast)) {
            this.core.addRule(className, `filter: contrast(${contrast / 100});`);
            return true;
        }
        
        return false;
    }
    
    processDropShadow(className) {
        const shadows = {
            'drop-shadow-sm': 'drop-shadow(0 1px 1px rgb(0 0 0 / 0.05))',
            'drop-shadow': 'drop-shadow(0 1px 2px rgb(0 0 0 / 0.1)) drop-shadow(0 1px 1px rgb(0 0 0 / 0.06))',
            'drop-shadow-md': 'drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))',
            'drop-shadow-lg': 'drop-shadow(0 10px 8px rgb(0 0 0 / 0.04)) drop-shadow(0 4px 3px rgb(0 0 0 / 0.1))',
            'drop-shadow-xl': 'drop-shadow(0 20px 13px rgb(0 0 0 / 0.03)) drop-shadow(0 8px 5px rgb(0 0 0 / 0.08))',
            'drop-shadow-2xl': 'drop-shadow(0 25px 25px rgb(0 0 0 / 0.15))',
            'drop-shadow-none': 'drop-shadow(0 0 #0000)'
        };
        
        if (shadows[className]) {
            this.core.addRule(className, `filter: ${shadows[className]};`);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('drop-shadow-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('drop-shadow-', ''));
            this.core.addRule(className, `filter: drop-shadow(${value});`);
            return true;
        }
        
        return false;
    }
    
    processGrayscale(className) {
        if (className === 'grayscale-0') {
            this.core.addRule(className, 'filter: grayscale(0);');
            return true;
        }
        
        if (className === 'grayscale') {
            this.core.addRule(className, 'filter: grayscale(100%);');
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('grayscale-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('grayscale-', ''));
            this.core.addRule(className, `filter: grayscale(${value});`);
            return true;
        }
        
        return false;
    }
    
    processHueRotate(className) {
        const isNegative = className.startsWith('-');
        const cleanClass = isNegative ? className.slice(1) : className;
        const value = cleanClass.replace('hue-rotate-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            const finalValue = isNegative ? `-${customValue}` : customValue;
            this.core.addRule(className, `filter: hue-rotate(${finalValue});`);
            return true;
        }
        
        // Handle predefined values
        const hueValues = {
            '0': '0deg',
            '15': '15deg',
            '30': '30deg',
            '60': '60deg',
            '90': '90deg',
            '180': '180deg'
        };
        
        if (hueValues[value]) {
            const deg = isNegative ? `-${hueValues[value]}` : hueValues[value];
            this.core.addRule(className, `filter: hue-rotate(${deg});`);
            return true;
        }
        
        return false;
    }
    
    processInvert(className) {
        if (className === 'invert-0') {
            this.core.addRule(className, 'filter: invert(0);');
            return true;
        }
        
        if (className === 'invert') {
            this.core.addRule(className, 'filter: invert(100%);');
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('invert-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('invert-', ''));
            this.core.addRule(className, `filter: invert(${value});`);
            return true;
        }
        
        return false;
    }
    
    processSaturate(className) {
        const value = className.replace('saturate-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `filter: saturate(${customValue});`);
            return true;
        }
        
        // Handle percentage values
        const saturate = parseInt(value);
        if (!isNaN(saturate)) {
            this.core.addRule(className, `filter: saturate(${saturate / 100});`);
            return true;
        }
        
        return false;
    }
    
    processSepia(className) {
        if (className === 'sepia-0') {
            this.core.addRule(className, 'filter: sepia(0);');
            return true;
        }
        
        if (className === 'sepia') {
            this.core.addRule(className, 'filter: sepia(100%);');
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('sepia-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('sepia-', ''));
            this.core.addRule(className, `filter: sepia(${value});`);
            return true;
        }
        
        return false;
    }
    
    processBackdropFilter(className) {
        const filterType = className.replace('backdrop-', '');
        
        // Backdrop blur
        if (filterType.startsWith('blur')) {
            const blurValue = filterType.replace('blur-', '');
            
            if (filterType === 'blur-none') {
                this.core.addRule(className, 'backdrop-filter: blur(0);');
                return true;
            }
            
            if (filterType === 'blur') {
                this.core.addRule(className, 'backdrop-filter: blur(8px);');
                return true;
            }
            
            const blurSizes = {
                'sm': '4px',
                'md': '12px',
                'lg': '16px',
                'xl': '24px',
                '2xl': '40px',
                '3xl': '64px'
            };
            
            if (blurSizes[blurValue]) {
                this.core.addRule(className, `backdrop-filter: blur(${blurSizes[blurValue]});`);
                return true;
            }
        }
        
        // Other backdrop filters
        const backdropFilters = {
            'backdrop-brightness': 'brightness',
            'backdrop-contrast': 'contrast',
            'backdrop-grayscale': 'grayscale',
            'backdrop-hue-rotate': 'hue-rotate',
            'backdrop-invert': 'invert',
            'backdrop-opacity': 'opacity',
            'backdrop-saturate': 'saturate',
            'backdrop-sepia': 'sepia'
        };
        
        for (const [prefix, filter] of Object.entries(backdropFilters)) {
            if (className.startsWith(prefix)) {
                const value = className.replace(`${prefix}-`, '');
                const filterValue = this.getFilterValue(filter, value);
                if (filterValue) {
                    this.core.addRule(className, `backdrop-filter: ${filter}(${filterValue});`);
                    return true;
                }
            }
        }
        
        return false;
    }
    
    getFilterValue(filter, value) {
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Handle numeric values for percentage-based filters
        const num = parseInt(value);
        if (!isNaN(num)) {
            if (['brightness', 'contrast', 'opacity', 'saturate'].includes(filter)) {
                return `${num / 100}`;
            }
            if (filter === 'hue-rotate') {
                return `${num}deg`;
            }
            if (['grayscale', 'invert', 'sepia'].includes(filter)) {
                return `${num}%`;
            }
        }
        
        return null;
    }
}