// chaleescss/modules/spacing.js
export default class SpacingModule {
    constructor(core) {
        this.core = core;
        this.scales = {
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
    }
    
    process(className) {
        // Padding
        if (className.startsWith('p-') || className.startsWith('p')) {
            return this.processPadding(className);
        }
        
        // Margin
        if (className.startsWith('m-') || className.match(/^-?m/)) {
            return this.processMargin(className);
        }
        
        // Gap
        if (className.startsWith('gap-')) {
            return this.processGap(className);
        }
        
        // Space between
        if (className.startsWith('space-')) {
            return this.processSpace(className);
        }
        
        return false;
    }
    
    processPadding(className) {
        const parts = className.split('-');
        const direction = parts[0];
        const value = parts.slice(1).join('-');
        
        const spacing = this.getSpacing(value);
        if (!spacing) return false;
        
        const rules = this.getPaddingRules(direction, spacing);
        if (rules) {
            this.core.addRule(className, rules);
            return true;
        }
        
        return false;
    }
    
    processMargin(className) {
        const isNegative = className.startsWith('-');
        const cleanClass = isNegative ? className.slice(1) : className;
        const parts = cleanClass.split('-');
        const direction = parts[0];
        const value = parts.slice(1).join('-');
        
        const spacing = this.getSpacing(value);
        if (!spacing) return false;
        
        const finalSpacing = isNegative ? `-${spacing}` : spacing;
        const rules = this.getMarginRules(direction, finalSpacing);
        
        if (rules) {
            this.core.addRule(className, rules);
            return true;
        }
        
        return false;
    }
    
    processGap(className) {
        const parts = className.split('-');
        
        if (parts[0] === 'gap') {
            const axis = parts[1];
            
            if (axis === 'x' || axis === 'y') {
                const value = parts.slice(2).join('-');
                const spacing = this.getSpacing(value);
                if (!spacing) return false;
                
                const property = axis === 'x' ? 'column-gap' : 'row-gap';
                this.core.addRule(className, `${property}: ${spacing};`);
                return true;
            } else {
                const value = parts.slice(1).join('-');
                const spacing = this.getSpacing(value);
                if (!spacing) return false;
                
                this.core.addRule(className, `gap: ${spacing};`);
                return true;
            }
        }
        
        return false;
    }
    
    processSpace(className) {
        const parts = className.split('-');
        
        if (parts[0] === 'space' && (parts[1] === 'x' || parts[1] === 'y')) {
            const axis = parts[1];
            const value = parts.slice(2).join('-');
            const spacing = this.getSpacing(value);
            
            if (!spacing) return false;
            
            const selector = axis === 'x' 
                ? `.${this.core.escapeSelector(className)} > * + *`
                : `.${this.core.escapeSelector(className)} > * + *`;
            
            const property = axis === 'x' ? 'margin-left' : 'margin-top';
            
            // Special handling for space-between utilities
            this.core.styleSheet.insertRule(
                `${selector} { ${property}: ${spacing}; }`,
                this.core.styleSheet.cssRules.length
            );
            
            return true;
        }
        
        return false;
    }
    
    getPaddingRules(direction, value) {
        switch(direction) {
            case 'p': return `padding: ${value};`;
            case 'px': return `padding-left: ${value}; padding-right: ${value};`;
            case 'py': return `padding-top: ${value}; padding-bottom: ${value};`;
            case 'pt': return `padding-top: ${value};`;
            case 'pr': return `padding-right: ${value};`;
            case 'pb': return `padding-bottom: ${value};`;
            case 'pl': return `padding-left: ${value};`;
            case 'ps': return `padding-inline-start: ${value};`;
            case 'pe': return `padding-inline-end: ${value};`;
            default: return null;
        }
    }
    
    getMarginRules(direction, value) {
        switch(direction) {
            case 'm': return `margin: ${value};`;
            case 'mx': return `margin-left: ${value}; margin-right: ${value};`;
            case 'my': return `margin-top: ${value}; margin-bottom: ${value};`;
            case 'mt': return `margin-top: ${value};`;
            case 'mr': return `margin-right: ${value};`;
            case 'mb': return `margin-bottom: ${value};`;
            case 'ml': return `margin-left: ${value};`;
            case 'ms': return `margin-inline-start: ${value};`;
            case 'me': return `margin-inline-end: ${value};`;
            default: return null;
        }
    }
    
    getSpacing(value) {
        // Handle auto
        if (value === 'auto') return 'auto';
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Handle predefined scales
        return this.scales[value] || null;
    }
}