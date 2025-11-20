// chaleescss/modules/layout.js
export default class LayoutModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Display
        if (this.processDisplay(className)) return true;
        
        // Position
        if (this.processPosition(className)) return true;
        
        // Width & Height
        if (this.processSize(className)) return true;
        
        // Overflow
        if (this.processOverflow(className)) return true;
        
        // Z-index
        if (this.processZIndex(className)) return true;
        
        // Object fit
        if (this.processObjectFit(className)) return true;
        
        // Visibility
        if (this.processVisibility(className)) return true;
        
        return false;
    }
    
    processDisplay(className) {
        const displays = [
            'block', 'inline-block', 'inline', 'flex', 'inline-flex',
            'table', 'inline-table', 'table-caption', 'table-cell',
            'table-column', 'table-column-group', 'table-footer-group',
            'table-header-group', 'table-row-group', 'table-row',
            'flow-root', 'grid', 'inline-grid', 'contents', 'list-item', 'hidden'
        ];
        
        if (displays.includes(className)) {
            const value = className === 'hidden' ? 'none' : className;
            this.core.addRule(className, `display: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processPosition(className) {
        // Position types
        const positions = ['static', 'fixed', 'absolute', 'relative', 'sticky'];
        if (positions.includes(className)) {
            this.core.addRule(className, `position: ${className};`);
            return true;
        }
        
        // Inset positions
        const insetPattern = /^(inset|top|right|bottom|left|inset-x|inset-y)-(.+)$/;
        const match = className.match(insetPattern);
        
        if (match) {
            const [, direction, value] = match;
            const spacing = this.getSpacing(value);
            
            if (spacing !== null) {
                let rules = '';
                switch(direction) {
                    case 'inset':
                        rules = `top: ${spacing}; right: ${spacing}; bottom: ${spacing}; left: ${spacing};`;
                        break;
                    case 'inset-x':
                        rules = `left: ${spacing}; right: ${spacing};`;
                        break;
                    case 'inset-y':
                        rules = `top: ${spacing}; bottom: ${spacing};`;
                        break;
                    default:
                        rules = `${direction}: ${spacing};`;
                }
                this.core.addRule(className, rules);
                return true;
            }
        }
        
        return false;
    }
    
    processSize(className) {
        // Width
        if (className.startsWith('w-')) {
            const value = className.replace('w-', '');
            const size = this.getSize(value);
            if (size) {
                this.core.addRule(className, `width: ${size};`);
                return true;
            }
        }
        
        // Height
        if (className.startsWith('h-')) {
            const value = className.replace('h-', '');
            const size = this.getSize(value);
            if (size) {
                this.core.addRule(className, `height: ${size};`);
                return true;
            }
        }
        
        // Min/Max Width/Height
        const sizePattern = /^(min-w|max-w|min-h|max-h)-(.+)$/;
        const match = className.match(sizePattern);
        
        if (match) {
            const [, property, value] = match;
            const size = this.getSize(value);
            if (size) {
                const cssProperty = property.replace('-', '-').replace('w', 'width').replace('h', 'height');
                this.core.addRule(className, `${cssProperty}: ${size};`);
                return true;
            }
        }
        
        return false;
    }
    
    processOverflow(className) {
        const overflowPattern = /^overflow(-x|-y)?-(auto|hidden|clip|visible|scroll)$/;
        const match = className.match(overflowPattern);
        
        if (match) {
            const [, axis, value] = match;
            const property = axis ? `overflow${axis}` : 'overflow';
            this.core.addRule(className, `${property}: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processZIndex(className) {
        if (className.startsWith('z-')) {
            const value = className.replace('z-', '');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `z-index: ${customValue};`);
                return true;
            }
            
            // Handle predefined values
            const zIndexes = {
                '0': '0',
                '10': '10',
                '20': '20',
                '30': '30',
                '40': '40',
                '50': '50',
                'auto': 'auto'
            };
            
            if (zIndexes[value]) {
                this.core.addRule(className, `z-index: ${zIndexes[value]};`);
                return true;
            }
        }
        
        return false;
    }
    
    processObjectFit(className) {
        if (className.startsWith('object-')) {
            const value = className.replace('object-', '');
            const fits = ['contain', 'cover', 'fill', 'none', 'scale-down'];
            
            if (fits.includes(value)) {
                this.core.addRule(className, `object-fit: ${value};`);
                return true;
            }
        }
        
        return false;
    }
    
    processVisibility(className) {
        if (className === 'visible') {
            this.core.addRule(className, 'visibility: visible;');
            return true;
        }
        
        if (className === 'invisible') {
            this.core.addRule(className, 'visibility: hidden;');
            return true;
        }
        
        return false;
    }
    
    getSize(value) {
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Special values
        const specialSizes = {
            'full': '100%',
            'screen': '100vw',
            'svw': '100svw',
            'lvw': '100lvw',
            'dvw': '100dvw',
            'min': 'min-content',
            'max': 'max-content',
            'fit': 'fit-content',
            'auto': 'auto'
        };
        
        if (specialSizes[value]) {
            return specialSizes[value];
        }
        
        // Fraction values
        if (value.includes('/')) {
            const [numerator, denominator] = value.split('/');
            const percentage = (parseInt(numerator) / parseInt(denominator)) * 100;
            return `${percentage}%`;
        }
        
        // Numeric values (rem-based)
        const numericSizes = {
            '0': '0px',
            'px': '1px',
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
        
        return numericSizes[value] || null;
    }
    
    getSpacing(value) {
        // Handle auto
        if (value === 'auto') return 'auto';
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Handle negative values
        if (value.startsWith('-')) {
            const positiveValue = this.getSize(value.slice(1));
            return positiveValue ? `-${positiveValue}` : null;
        }
        
        // Use getSize for consistency
        return this.getSize(value);
    }
}