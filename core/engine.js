// chaleescss/core/engine.js
export default class ChaleesCore {
    constructor(config) {
        this.config = config;
        this.styleSheet = null;
        this.styleRules = new Map();
        this.breakpoints = {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            '2xl': '1536px'
        };
        
        this.initStyleSheet();
    }
    
    initStyleSheet() {
        const styleId = 'chalees-styles';
        let styleElement = document.getElementById(styleId);
        
        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = styleId;
            document.head.appendChild(styleElement);
        }
        
        this.styleSheet = styleElement.sheet;
    }
    
    addRule(selector, rules, media = null) {
        const ruleKey = media ? `${media}-${selector}` : selector;
        
        if (this.styleRules.has(ruleKey)) return;
        
        let cssRule = `.${this.escapeSelector(selector)} { ${rules} }`;
        
        if (this.config.important) {
            cssRule = cssRule.replace(/;/g, ' !important;');
        }
        
        if (media) {
            cssRule = `@media (min-width: ${this.breakpoints[media]}) { ${cssRule} }`;
        }
        
        try {
            this.styleSheet.insertRule(cssRule, this.styleSheet.cssRules.length);
            this.styleRules.set(ruleKey, true);
        } catch (e) {
            console.warn('Failed to insert rule:', cssRule, e);
        }
    }
    
    escapeSelector(selector) {
        return selector.replace(/([^\w-])/g, '\\$1');
    }
    
    parseValue(value) {
        // Handle arbitrary values like [100px] or [#fff]
        if (value.startsWith('[') && value.endsWith(']')) {
            return value.slice(1, -1);
        }
        return value;
    }
    
    parseOpacity(className) {
        // Handle opacity like bg-red-500/50
        const parts = className.split('/');
        if (parts.length === 2) {
            const opacity = parseInt(parts[1]);
            if (!isNaN(opacity)) {
                return {
                    baseClass: parts[0],
                    opacity: opacity / 100
                };
            }
        }
        return null;
    }
}