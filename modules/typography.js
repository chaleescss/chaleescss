// chaleescss/modules/typography.js
export default class TypographyModule {
    constructor(core) {
        this.core = core;
        this.fontSizes = {
            'xs': ['0.75rem', '1rem'],
            'sm': ['0.875rem', '1.25rem'],
            'base': ['1rem', '1.5rem'],
            'lg': ['1.125rem', '1.75rem'],
            'xl': ['1.25rem', '1.75rem'],
            '2xl': ['1.5rem', '2rem'],
            '3xl': ['1.875rem', '2.25rem'],
            '4xl': ['2.25rem', '2.5rem'],
            '5xl': ['3rem', '1'],
            '6xl': ['3.75rem', '1'],
            '7xl': ['4.5rem', '1'],
            '8xl': ['6rem', '1'],
            '9xl': ['8rem', '1']
        };
        
        this.fontWeights = {
            'thin': '100',
            'extralight': '200',
            'light': '300',
            'normal': '400',
            'medium': '500',
            'semibold': '600',
            'bold': '700',
            'extrabold': '800',
            'black': '900'
        };
    }
    
    process(className) {
        // Font size
        if (className.startsWith('text-') && this.processFontSize(className)) {
            return true;
        }
        
        // Font weight
        if (className.startsWith('font-')) {
            return this.processFontWeight(className);
        }
        
        // Text alignment
        if (className.startsWith('text-') && this.processTextAlign(className)) {
            return true;
        }
        
        // Line height
        if (className.startsWith('leading-')) {
            return this.processLineHeight(className);
        }
        
        // Letter spacing
        if (className.startsWith('tracking-')) {
            return this.processLetterSpacing(className);
        }
        
        // Text decoration
        if (this.processTextDecoration(className)) {
            return true;
        }
        
        // Text transform
        if (this.processTextTransform(className)) {
            return true;
        }
        
        // Font style
        if (className === 'italic' || className === 'not-italic') {
            return this.processFontStyle(className);
        }
        
        // Word break
        if (className.startsWith('break-')) {
            return this.processWordBreak(className);
        }
        
        // Whitespace
        if (className.startsWith('whitespace-')) {
            return this.processWhitespace(className);
        }
        
        // Text overflow
        if (className === 'truncate' || className.startsWith('text-ellipsis')) {
            return this.processTextOverflow(className);
        }
        
        return false;
    }
    
    processFontSize(className) {
        const size = className.replace('text-', '');
        
        // Handle arbitrary values
        if (size.startsWith('[') && size.endsWith(']')) {
            const value = this.core.parseValue(size);
            this.core.addRule(className, `font-size: ${value};`);
            return true;
        }
        
        // Handle predefined sizes
        if (this.fontSizes[size]) {
            const [fontSize, lineHeight] = this.fontSizes[size];
            this.core.addRule(className, `font-size: ${fontSize}; line-height: ${lineHeight};`);
            return true;
        }
        
        return false;
    }
    
    processFontWeight(className) {
        const weight = className.replace('font-', '');
        
        // Handle arbitrary values
        if (weight.startsWith('[') && weight.endsWith(']')) {
            const value = this.core.parseValue(weight);
            this.core.addRule(className, `font-weight: ${value};`);
            return true;
        }
        
        // Handle predefined weights
        if (this.fontWeights[weight]) {
            this.core.addRule(className, `font-weight: ${this.fontWeights[weight]};`);
            return true;
        }
        
        return false;
    }
    
    processTextAlign(className) {
        const alignments = ['left', 'center', 'right', 'justify', 'start', 'end'];
        const align = className.replace('text-', '');
        
        if (alignments.includes(align)) {
            this.core.addRule(className, `text-align: ${align};`);
            return true;
        }
        
        return false;
    }
    
    processLineHeight(className) {
        const lineHeights = {
            'none': '1',
            'tight': '1.25',
            'snug': '1.375',
            'normal': '1.5',
            'relaxed': '1.625',
            'loose': '2',
            '3': '.75rem',
            '4': '1rem',
            '5': '1.25rem',
            '6': '1.5rem',
            '7': '1.75rem',
            '8': '2rem',
            '9': '2.25rem',
            '10': '2.5rem'
        };
        
        const value = className.replace('leading-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `line-height: ${customValue};`);
            return true;
        }
        
        // Handle predefined values
        if (lineHeights[value]) {
            this.core.addRule(className, `line-height: ${lineHeights[value]};`);
            return true;
        }
        
        return false;
    }
    
    processLetterSpacing(className) {
        const letterSpacings = {
            'tighter': '-0.05em',
            'tight': '-0.025em',
            'normal': '0em',
            'wide': '0.025em',
            'wider': '0.05em',
            'widest': '0.1em'
        };
        
        const value = className.replace('tracking-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `letter-spacing: ${customValue};`);
            return true;
        }
        
        // Handle predefined values
        if (letterSpacings[value]) {
            this.core.addRule(className, `letter-spacing: ${letterSpacings[value]};`);
            return true;
        }
        
        return false;
    }
    
    processTextDecoration(className) {
        const decorations = {
            'underline': 'text-decoration: underline;',
            'overline': 'text-decoration: overline;',
            'line-through': 'text-decoration: line-through;',
            'no-underline': 'text-decoration: none;'
        };
        
        if (decorations[className]) {
            this.core.addRule(className, decorations[className]);
            return true;
        }
        
        return false;
    }
    
    processTextTransform(className) {
        const transforms = {
            'uppercase': 'text-transform: uppercase;',
            'lowercase': 'text-transform: lowercase;',
            'capitalize': 'text-transform: capitalize;',
            'normal-case': 'text-transform: none;'
        };
        
        if (transforms[className]) {
            this.core.addRule(className, transforms[className]);
            return true;
        }
        
        return false;
    }
    
    processFontStyle(className) {
        if (className === 'italic') {
            this.core.addRule(className, 'font-style: italic;');
            return true;
        }
        
        if (className === 'not-italic') {
            this.core.addRule(className, 'font-style: normal;');
            return true;
        }
        
        return false;
    }
    
    processWordBreak(className) {
        const breakTypes = {
            'break-normal': 'overflow-wrap: normal; word-break: normal;',
            'break-words': 'overflow-wrap: break-word;',
            'break-all': 'word-break: break-all;',
            'break-keep': 'word-break: keep-all;'
        };
        
        if (breakTypes[className]) {
            this.core.addRule(className, breakTypes[className]);
            return true;
        }
        
        return false;
    }
    
    processWhitespace(className) {
        const whitespaceTypes = {
            'whitespace-normal': 'white-space: normal;',
            'whitespace-nowrap': 'white-space: nowrap;',
            'whitespace-pre': 'white-space: pre;',
            'whitespace-pre-line': 'white-space: pre-line;',
            'whitespace-pre-wrap': 'white-space: pre-wrap;',
            'whitespace-break-spaces': 'white-space: break-spaces;'
        };
        
        if (whitespaceTypes[className]) {
            this.core.addRule(className, whitespaceTypes[className]);
            return true;
        }
        
        return false;
    }
    
    processTextOverflow(className) {
        if (className === 'truncate') {
            this.core.addRule(className, 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;');
            return true;
        }
        
        if (className === 'text-ellipsis') {
            this.core.addRule(className, 'text-overflow: ellipsis;');
            return true;
        }
        
        if (className === 'text-clip') {
            this.core.addRule(className, 'text-overflow: clip;');
            return true;
        }
        
        return false;
    }
}