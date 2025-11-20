// chaleescss/modules/borders.js
export default class BorderModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Border width
        if (className.startsWith('border') && this.processBorderWidth(className)) {
            return true;
        }
        
        // Border radius
        if (className.startsWith('rounded')) {
            return this.processBorderRadius(className);
        }
        
        // Border style
        if (this.processBorderStyle(className)) {
            return true;
        }
        
        // Outline
        if (className.startsWith('outline')) {
            return this.processOutline(className);
        }
        
        // Ring
        if (className.startsWith('ring')) {
            return this.processRing(className);
        }
        
        // Divide
        if (className.startsWith('divide-')) {
            return this.processDivide(className);
        }
        
        return false;
    }
    
    processBorderWidth(className) {
        const widthMap = {
            'border': '1px',
            'border-0': '0px',
            'border-2': '2px',
            'border-4': '4px',
            'border-8': '8px'
        };
        
        // Handle specific directions
        const directions = ['t', 'r', 'b', 'l', 'x', 'y', 's', 'e'];
        
        for (const dir of directions) {
            const pattern = new RegExp(`^border-${dir}(-\\d+)?$`);
            if (pattern.test(className)) {
                const parts = className.split('-');
                const width = parts[2] ? `${parts[2]}px` : '1px';
                
                let rules = '';
                switch(dir) {
                    case 't': rules = `border-top-width: ${width};`; break;
                    case 'r': rules = `border-right-width: ${width};`; break;
                    case 'b': rules = `border-bottom-width: ${width};`; break;
                    case 'l': rules = `border-left-width: ${width};`; break;
                    case 'x': rules = `border-left-width: ${width}; border-right-width: ${width};`; break;
                    case 'y': rules = `border-top-width: ${width}; border-bottom-width: ${width};`; break;
                    case 's': rules = `border-inline-start-width: ${width};`; break;
                    case 'e': rules = `border-inline-end-width: ${width};`; break;
                }
                
                this.core.addRule(className, rules);
                return true;
            }
        }
        
        // Handle arbitrary values
        if (className.startsWith('border-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('border-', ''));
            this.core.addRule(className, `border-width: ${value};`);
            return true;
        }
        
        // Handle base border widths
        if (widthMap[className]) {
            this.core.addRule(className, `border-width: ${widthMap[className]};`);
            return true;
        }
        
        return false;
    }
    
    processBorderRadius(className) {
        const radiusMap = {
            'rounded-none': '0px',
            'rounded-sm': '0.125rem',
            'rounded': '0.25rem',
            'rounded-md': '0.375rem',
            'rounded-lg': '0.5rem',
            'rounded-xl': '0.75rem',
            'rounded-2xl': '1rem',
            'rounded-3xl': '1.5rem',
            'rounded-full': '9999px'
        };
        
        // Handle base rounded
        if (radiusMap[className]) {
            this.core.addRule(className, `border-radius: ${radiusMap[className]};`);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('rounded-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('rounded-', ''));
            this.core.addRule(className, `border-radius: ${value};`);
            return true;
        }
        
        // Handle specific corners
        const cornerPatterns = [
            { pattern: /^rounded-t-(.+)$/, props: ['border-top-left-radius', 'border-top-right-radius'] },
            { pattern: /^rounded-r-(.+)$/, props: ['border-top-right-radius', 'border-bottom-right-radius'] },
            { pattern: /^rounded-b-(.+)$/, props: ['border-bottom-left-radius', 'border-bottom-right-radius'] },
            { pattern: /^rounded-l-(.+)$/, props: ['border-top-left-radius', 'border-bottom-left-radius'] },
            { pattern: /^rounded-tl-(.+)$/, props: ['border-top-left-radius'] },
            { pattern: /^rounded-tr-(.+)$/, props: ['border-top-right-radius'] },
            { pattern: /^rounded-br-(.+)$/, props: ['border-bottom-right-radius'] },
            { pattern: /^rounded-bl-(.+)$/, props: ['border-bottom-left-radius'] },
            { pattern: /^rounded-s-(.+)$/, props: ['border-start-start-radius', 'border-end-start-radius'] },
            { pattern: /^rounded-e-(.+)$/, props: ['border-start-end-radius', 'border-end-end-radius'] },
            { pattern: /^rounded-ss-(.+)$/, props: ['border-start-start-radius'] },
            { pattern: /^rounded-se-(.+)$/, props: ['border-start-end-radius'] },
            { pattern: /^rounded-ee-(.+)$/, props: ['border-end-end-radius'] },
            { pattern: /^rounded-es-(.+)$/, props: ['border-end-start-radius'] }
        ];
        
        for (const { pattern, props } of cornerPatterns) {
            const match = className.match(pattern);
            if (match) {
                const value = match[1];
                let radius;
                
                // Handle arbitrary values
                if (value.startsWith('[') && value.endsWith(']')) {
                    radius = this.core.parseValue(value);
                } else {
                    // Map predefined values
                    const sizeMap = {
                        'none': '0px',
                        'sm': '0.125rem',
                        'md': '0.375rem',
                        'lg': '0.5rem',
                        'xl': '0.75rem',
                        '2xl': '1rem',
                        '3xl': '1.5rem',
                        'full': '9999px'
                    };
                    radius = sizeMap[value] || '0.25rem';
                }
                
                const rules = props.map(prop => `${prop}: ${radius}`).join('; ') + ';';
                this.core.addRule(className, rules);
                return true;
            }
        }
        
        return false;
    }
    
    processBorderStyle(className) {
        const styles = ['border-solid', 'border-dashed', 'border-dotted', 'border-double', 'border-hidden', 'border-none'];
        
        if (styles.includes(className)) {
            const style = className.replace('border-', '');
            this.core.addRule(className, `border-style: ${style};`);
            return true;
        }
        
        return false;
    }
    
    processOutline(className) {
        // Outline width
        if (className === 'outline-none') {
            this.core.addRule(className, 'outline: 2px solid transparent; outline-offset: 2px;');
            return true;
        }
        
        if (className === 'outline') {
            this.core.addRule(className, 'outline-style: solid;');
            return true;
        }
        
        const outlineWidths = {
            'outline-0': 'outline-width: 0px;',
            'outline-1': 'outline-width: 1px;',
            'outline-2': 'outline-width: 2px;',
            'outline-4': 'outline-width: 4px;',
            'outline-8': 'outline-width: 8px;'
        };
        
        if (outlineWidths[className]) {
            this.core.addRule(className, outlineWidths[className]);
            return true;
        }
        
        // Outline style
        const outlineStyles = ['outline-dashed', 'outline-dotted', 'outline-double'];
        if (outlineStyles.includes(className)) {
            const style = className.replace('outline-', '');
            this.core.addRule(className, `outline-style: ${style};`);
            return true;
        }
        
        // Outline offset
        if (className.startsWith('outline-offset-')) {
            const value = className.replace('outline-offset-', '');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `outline-offset: ${customValue};`);
                return true;
            }
            
            const offsets = {
                '0': '0px',
                '1': '1px',
                '2': '2px',
                '4': '4px',
                '8': '8px'
            };
            
            if (offsets[value]) {
                this.core.addRule(className, `outline-offset: ${offsets[value]};`);
                return true;
            }
        }
        
        return false;
    }
    
    processRing(className) {
        // Ring width
        if (className === 'ring') {
            this.core.addRule(className, 'box-shadow: var(--chalees-ring-shadow, 0 0 #0000);');
            return true;
        }
        
        if (className === 'ring-inset') {
            this.core.addRule(className, '--chalees-ring-inset: inset;');
            return true;
        }
        
        const ringWidths = {
            'ring-0': '--chalees-ring-width: 0px;',
            'ring-1': '--chalees-ring-width: 1px;',
            'ring-2': '--chalees-ring-width: 2px;',
            'ring-4': '--chalees-ring-width: 4px;',
            'ring-8': '--chalees-ring-width: 8px;'
        };
        
        if (ringWidths[className]) {
            this.core.addRule(className, ringWidths[className]);
            return true;
        }
        
        // Ring offset
        if (className.startsWith('ring-offset-')) {
            const value = className.replace('ring-offset-', '');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `--chalees-ring-offset-width: ${customValue};`);
                return true;
            }
            
            const offsets = {
                '0': '0px',
                '1': '1px',
                '2': '2px',
                '4': '4px',
                '8': '8px'
            };
            
            if (offsets[value]) {
                this.core.addRule(className, `--chalees-ring-offset-width: ${offsets[value]};`);
                return true;
            }
        }
        
        return false;
    }
    
    processDivide(className) {
        // Divide width
        if (className.startsWith('divide-x') || className.startsWith('divide-y')) {
            const direction = className.includes('divide-x') ? 'x' : 'y';
            const value = className.replace(`divide-${direction}-`, '');
            
            let width = '1px';
            if (value === '0') width = '0px';
            else if (value === '2') width = '2px';
            else if (value === '4') width = '4px';
            else if (value === '8') width = '8px';
            else if (value === 'reverse') {
                const selector = `.${this.core.escapeSelector(className)} > * + *`;
                const property = direction === 'x' ? '--chalees-divide-x-reverse' : '--chalees-divide-y-reverse';
                this.core.styleSheet.insertRule(`${selector} { ${property}: 1; }`, this.core.styleSheet.cssRules.length);
                return true;
            }
            
            const selector = `.${this.core.escapeSelector(className)} > * + *`;
            const property = direction === 'x' ? 'border-left-width' : 'border-top-width';
            
            this.core.styleSheet.insertRule(`${selector} { ${property}: ${width}; }`, this.core.styleSheet.cssRules.length);
            return true;
        }
        
        // Divide style
        const divideStyles = ['divide-solid', 'divide-dashed', 'divide-dotted', 'divide-double', 'divide-none'];
        if (divideStyles.includes(className)) {
            const style = className.replace('divide-', '');
            const selector = `.${this.core.escapeSelector(className)} > * + *`;
            this.core.styleSheet.insertRule(`${selector} { border-style: ${style}; }`, this.core.styleSheet.cssRules.length);
            return true;
        }
        
        return false;
    }
}