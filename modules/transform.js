// chaleescss/modules/transform.js
export default class TransformModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Transform
        if (className === 'transform') {
            this.core.addRule(className, 'transform: translate(var(--chalees-translate-x, 0), var(--chalees-translate-y, 0)) rotate(var(--chalees-rotate, 0)) skewX(var(--chalees-skew-x, 0)) skewY(var(--chalees-skew-y, 0)) scaleX(var(--chalees-scale-x, 1)) scaleY(var(--chalees-scale-y, 1));');
            return true;
        }
        
        if (className === 'transform-none') {
            this.core.addRule(className, 'transform: none;');
            return true;
        }
        
        // Scale
        if (className.startsWith('scale-')) {
            return this.processScale(className);
        }
        
        // Rotate
        if (className.startsWith('rotate-') || className.startsWith('-rotate-')) {
            return this.processRotate(className);
        }
        
        // Translate
        if (className.startsWith('translate-') || className.startsWith('-translate-')) {
            return this.processTranslate(className);
        }
        
        // Skew
        if (className.startsWith('skew-') || className.startsWith('-skew-')) {
            return this.processSkew(className);
        }
        
        // Transform origin
        if (className.startsWith('origin-')) {
            return this.processOrigin(className);
        }
        
        return false;
    }
    
    processScale(className) {
        const parts = className.split('-');
        
        // scale-x-* or scale-y-*
        if (parts[1] === 'x' || parts[1] === 'y') {
            const axis = parts[1];
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                const property = `--chalees-scale-${axis}`;
                this.core.addRule(className, `${property}: ${customValue};`);
                return true;
            }
            
            // Handle predefined values
            const scale = this.getScaleValue(value);
            if (scale !== null) {
                const property = `--chalees-scale-${axis}`;
                this.core.addRule(className, `${property}: ${scale};`);
                return true;
            }
        } else {
            // scale-*
            const value = parts.slice(1).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `--chalees-scale-x: ${customValue}; --chalees-scale-y: ${customValue};`);
                return true;
            }
            
            // Handle predefined values
            const scale = this.getScaleValue(value);
            if (scale !== null) {
                this.core.addRule(className, `--chalees-scale-x: ${scale}; --chalees-scale-y: ${scale};`);
                return true;
            }
        }
        
        return false;
    }
    
    processRotate(className) {
        const isNegative = className.startsWith('-');
        const cleanClass = isNegative ? className.slice(1) : className;
        const value = cleanClass.replace('rotate-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            const finalValue = isNegative ? `-${customValue}` : customValue;
            this.core.addRule(className, `--chalees-rotate: ${finalValue};`);
            return true;
        }
        
        // Handle predefined values
        const rotateValues = {
            '0': '0deg',
            '1': '1deg',
            '2': '2deg',
            '3': '3deg',
            '6': '6deg',
            '12': '12deg',
            '45': '45deg',
            '90': '90deg',
            '180': '180deg'
        };
        
        if (rotateValues[value]) {
            const deg = isNegative ? `-${rotateValues[value]}` : rotateValues[value];
            this.core.addRule(className, `--chalees-rotate: ${deg};`);
            return true;
        }
        
        return false;
    }
    
    processTranslate(className) {
        const isNegative = className.startsWith('-');
        const cleanClass = isNegative ? className.slice(1) : className;
        const parts = cleanClass.split('-');
        
        // translate-x-* or translate-y-*
        if (parts[1] === 'x' || parts[1] === 'y') {
            const axis = parts[1];
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                const finalValue = isNegative ? `-${customValue}` : customValue;
                const property = `--chalees-translate-${axis}`;
                this.core.addRule(className, `${property}: ${finalValue};`);
                return true;
            }
            
            // Handle predefined values
            const translate = this.getTranslateValue(value);
            if (translate !== null) {
                const finalValue = isNegative ? `-${translate}` : translate;
                const property = `--chalees-translate-${axis}`;
                this.core.addRule(className, `${property}: ${finalValue};`);
                return true;
            }
        }
        
        return false;
    }
    
    processSkew(className) {
        const isNegative = className.startsWith('-');
        const cleanClass = isNegative ? className.slice(1) : className;
        const parts = cleanClass.split('-');
        
        // skew-x-* or skew-y-*
        if (parts[1] === 'x' || parts[1] === 'y') {
            const axis = parts[1];
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                const finalValue = isNegative ? `-${customValue}` : customValue;
                const property = `--chalees-skew-${axis}`;
                this.core.addRule(className, `${property}: ${finalValue};`);
                return true;
            }
            
            // Handle predefined values
            const skewValues = {
                '0': '0deg',
                '1': '1deg',
                '2': '2deg',
                '3': '3deg',
                '6': '6deg',
                '12': '12deg'
            };
            
            if (skewValues[value]) {
                const deg = isNegative ? `-${skewValues[value]}` : skewValues[value];
                const property = `--chalees-skew-${axis}`;
                this.core.addRule(className, `${property}: ${deg};`);
                return true;
            }
        }
        
        return false;
    }
    
    processOrigin(className) {
        const value = className.replace('origin-', '');
        
        const origins = {
            'center': 'center',
            'top': 'top',
            'top-right': 'top right',
            'right': 'right',
            'bottom-right': 'bottom right',
            'bottom': 'bottom',
            'bottom-left': 'bottom left',
            'left': 'left',
            'top-left': 'top left'
        };
        
        if (origins[value]) {
            this.core.addRule(className, `transform-origin: ${origins[value]};`);
            return true;
        }
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `transform-origin: ${customValue};`);
            return true;
        }
        
        return false;
    }
    
    getScaleValue(value) {
        const scaleValues = {
            '0': '0',
            '50': '.5',
            '75': '.75',
            '90': '.9',
            '95': '.95',
            '100': '1',
            '105': '1.05',
            '110': '1.1',
            '125': '1.25',
            '150': '1.5'
        };
        
        return scaleValues[value] || null;
    }
    
    getTranslateValue(value) {
        // Handle percentage values
        if (value === 'full') return '100%';
        if (value === '1/2') return '50%';
        if (value === '1/3') return '33.333333%';
        if (value === '2/3') return '66.666667%';
        if (value === '1/4') return '25%';
        if (value === '2/4') return '50%';
        if (value === '3/4') return '75%';
        
        // Handle rem values
        const remValues = {
            'px': '1px',
            '0': '0px',
            '0.5': '0.125rem',
            '1': '0.25rem',
            '1.5': '0.375rem',
            '2': '0.5rem',
            '2.5': '0.625rem',
            '3': '0.75rem',
            '3.5': '0.875rem',
            '4': '1rem',
            '5': '1.25rem',
            '6': '1.5rem',
            '7': '1.75rem',
            '8': '2rem',
            '9': '2.25rem',
            '10': '2.5rem',
            '11': '2.75rem',
            '12': '3rem',
            '14': '3.5rem',
            '16': '4rem',
            '20': '5rem',
            '24': '6rem',
            '28': '7rem',
            '32': '8rem',
            '36': '9rem',
            '40': '10rem',
            '44': '11rem',
            '48': '12rem',
            '52': '13rem',
            '56': '14rem',
            '60': '15rem',
            '64': '16rem',
            '72': '18rem',
            '80': '20rem',
            '96': '24rem'
        };
        
        return remValues[value] || null;
    }
}