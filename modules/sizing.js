// modules/sizing.js  
export default class SizingModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Aspect Ratio
        if (className.startsWith('aspect-')) {
            return this.processAspectRatio(className);
        }
        
        // Container Queries
        if (className.startsWith('container')) {
            return this.processContainer(className);
        }
        
        // Columns
        if (className.startsWith('columns-')) {
            return this.processColumns(className);
        }
        
        // Break utilities
        if (className.startsWith('break-')) {
            return this.processBreak(className);
        }
        
        return false;
    }
    
    processAspectRatio(className) {
        const ratios = {
            'aspect-auto': 'aspect-ratio: auto;',
            'aspect-square': 'aspect-ratio: 1 / 1;',
            'aspect-video': 'aspect-ratio: 16 / 9;',
            'aspect-4/3': 'aspect-ratio: 4 / 3;',
            'aspect-21/9': 'aspect-ratio: 21 / 9;'
        };
        
        if (ratios[className]) {
            this.core.addRule(className, ratios[className]);
            return true;
        }
        
        // Custom aspect ratio
        const match = className.match(/^aspect-\[(.+)\]$/);
        if (match) {
            const value = match[1];
            this.core.addRule(className, `aspect-ratio: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processContainer(className) {
        if (className === 'container') {
            const containerCSS = `
                width: 100%;
                margin-right: auto;
                margin-left: auto;
                padding-right: 1rem;
                padding-left: 1rem;
            `;
            this.core.addRule(className, containerCSS);
            
            // Add responsive max-widths
            const breakpoints = {
                'sm': ['640px', '640px'],
                'md': ['768px', '768px'],
                'lg': ['1024px', '1024px'],
                'xl': ['1280px', '1280px'],
                '2xl': ['1536px', '1536px']
            };
            
            for (const [breakpoint, [minWidth, maxWidth]] of Object.entries(breakpoints)) {
                const mediaQuery = `@media (min-width: ${minWidth})`;
                const rule = `.container { max-width: ${maxWidth}; }`;
                this.core.styleSheet.insertRule(`${mediaQuery} { ${rule} }`, this.core.styleSheet.cssRules.length);
            }
            
            return true;
        }
        
        // Container types
        const containerTypes = {
            'container-sm': 'container-type: inline-size;',
            'container-md': 'container-type: inline-size;',
            'container-lg': 'container-type: inline-size;',
            'container-xl': 'container-type: inline-size;',
            'container-2xl': 'container-type: inline-size;',
            'container-normal': 'container-type: normal;',
            'container-size': 'container-type: size;',
            'container-inline-size': 'container-type: inline-size;'
        };
        
        if (containerTypes[className]) {
            this.core.addRule(className, containerTypes[className]);
            return true;
        }
        
        return false;
    }
    
    processColumns(className) {
        const columns = {
            'columns-1': 'columns: 1;',
            'columns-2': 'columns: 2;',
            'columns-3': 'columns: 3;',
            'columns-4': 'columns: 4;',
            'columns-5': 'columns: 5;',
            'columns-6': 'columns: 6;',
            'columns-7': 'columns: 7;',
            'columns-8': 'columns: 8;',
            'columns-9': 'columns: 9;',
            'columns-10': 'columns: 10;',
            'columns-11': 'columns: 11;',
            'columns-12': 'columns: 12;',
            'columns-auto': 'columns: auto;',
            'columns-3xs': 'columns: 16rem;',
            'columns-2xs': 'columns: 18rem;',
            'columns-xs': 'columns: 20rem;',
            'columns-sm': 'columns: 24rem;',
            'columns-md': 'columns: 28rem;',
            'columns-lg': 'columns: 32rem;',
            'columns-xl': 'columns: 36rem;',
            'columns-2xl': 'columns: 42rem;',
            'columns-3xl': 'columns: 48rem;',
            'columns-4xl': 'columns: 56rem;',
            'columns-5xl': 'columns: 64rem;',
            'columns-6xl': 'columns: 72rem;',
            'columns-7xl': 'columns: 80rem;'
        };
        
        if (columns[className]) {
            this.core.addRule(className, columns[className]);
            return true;
        }
        
        // Custom columns
        const match = className.match(/^columns-\[(.+)\]$/);
        if (match) {
            const value = match[1];
            this.core.addRule(className, `columns: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processBreak(className) {
        const breaks = {
            'break-after-auto': 'break-after: auto;',
            'break-after-avoid': 'break-after: avoid;',
            'break-after-all': 'break-after: all;',
            'break-after-avoid-page': 'break-after: avoid-page;',
            'break-after-page': 'break-after: page;',
            'break-after-left': 'break-after: left;',
            'break-after-right': 'break-after: right;',
            'break-after-column': 'break-after: column;',
            
            'break-before-auto': 'break-before: auto;',
            'break-before-avoid': 'break-before: avoid;',
            'break-before-all': 'break-before: all;',
            'break-before-avoid-page': 'break-before: avoid-page;',
            'break-before-page': 'break-before: page;',
            'break-before-left': 'break-before: left;',
            'break-before-right': 'break-before: right;',
            'break-before-column': 'break-before: column;',
            
            'break-inside-auto': 'break-inside: auto;',
            'break-inside-avoid': 'break-inside: avoid;',
            'break-inside-avoid-page': 'break-inside: avoid-page;',
            'break-inside-avoid-column': 'break-inside: avoid-column;'
        };
        
        if (breaks[className]) {
            this.core.addRule(className, breaks[className]);
            return true;
        }
        
        return false;
    }
}