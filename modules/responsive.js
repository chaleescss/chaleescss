// modules/responsive.js
export default class ResponsiveModule {
    constructor(core) {
        this.core = core;
        this.breakpoints = {
            'xs': '475px',
            'sm': '640px',
            'md': '768px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1536px',
            '3xl': '1920px'
        };
        
        // Store processed rules for reuse
        this.processedRules = new Map();
    }
    
    process(className) {
        // Check for responsive prefixes
        for (const [prefix, minWidth] of Object.entries(this.breakpoints)) {
            if (className.startsWith(`${prefix}:`)) {
                const baseClass = className.replace(`${prefix}:`, '');
                return this.processResponsiveClass(baseClass, prefix, minWidth);
            }
        }
        
        // Pseudo-classes
        const pseudoClasses = [
            // Interactive states
            'hover', 'focus', 'focus-within', 'focus-visible', 'active',
            
            // Link states
            'visited', 'target', 'link',
            
            // Form states
            'disabled', 'enabled', 'checked', 'indeterminate', 'default',
            'required', 'valid', 'invalid', 'in-range', 'out-of-range',
            'placeholder-shown', 'autofill', 'read-only',
            
            // Structural pseudo-classes
            'first', 'last', 'only', 'odd', 'even',
            'first-child', 'last-child', 'only-child',
            'first-of-type', 'last-of-type', 'only-of-type',
            'empty', 'root', 'scope',
            
            // Additional states
            'open', 'closed', 'fullscreen', 'modal', 'picture-in-picture',
            'defined', 'undefined'
        ];
        
        for (const state of pseudoClasses) {
            if (className.startsWith(`${state}:`)) {
                const baseClass = className.replace(`${state}:`, '');
                return this.processPseudoClass(baseClass, state);
            }
        }
        
        // Pseudo-elements
        const pseudoElements = [
            'before', 'after', 'placeholder', 'file', 
            'marker', 'selection', 'first-line', 'first-letter',
            'backdrop', 'cue', 'cue-region', 'part', 'slotted'
        ];
        
        for (const element of pseudoElements) {
            if (className.startsWith(`${element}:`)) {
                const baseClass = className.replace(`${element}:`, '');
                return this.processPseudoElement(baseClass, element);
            }
        }
        
        // Group modifiers
        if (className.startsWith('group-hover:')) {
            const baseClass = className.replace('group-hover:', '');
            return this.processGroupModifier(baseClass, 'hover');
        }
        
        if (className.startsWith('group-focus:')) {
            const baseClass = className.replace('group-focus:', '');
            return this.processGroupModifier(baseClass, 'focus');
        }
        
        // Peer modifiers
        if (className.startsWith('peer-')) {
            return this.processPeerModifier(className);
        }
        
        // Dark mode
        if (className.startsWith('dark:')) {
            const baseClass = className.replace('dark:', '');
            return this.processDarkMode(baseClass);
        }
        
        // Light mode
        if (className.startsWith('light:')) {
            const baseClass = className.replace('light:', '');
            return this.processLightMode(baseClass);
        }
        
        // Print mode
        if (className.startsWith('print:')) {
            const baseClass = className.replace('print:', '');
            return this.processPrintMode(baseClass);
        }
        
        // Screen readers
        if (className === 'sr-only') {
            return this.processScreenReader();
        }
        
        if (className === 'not-sr-only') {
            return this.processNotScreenReader();
        }
        
        // Motion preferences
        if (className.startsWith('motion-safe:')) {
            const baseClass = className.replace('motion-safe:', '');
            return this.processMotionSafe(baseClass);
        }
        
        if (className.startsWith('motion-reduce:')) {
            const baseClass = className.replace('motion-reduce:', '');
            return this.processMotionReduce(baseClass);
        }
        
        // Orientation
        if (className.startsWith('portrait:')) {
            const baseClass = className.replace('portrait:', '');
            return this.processOrientation(baseClass, 'portrait');
        }
        
        if (className.startsWith('landscape:')) {
            const baseClass = className.replace('landscape:', '');
            return this.processOrientation(baseClass, 'landscape');
        }
        
        // Container queries
        if (className.startsWith('@')) {
            return this.processContainerQuery(className);
        }
        
        // RTL/LTR support
        if (className.startsWith('rtl:')) {
            const baseClass = className.replace('rtl:', '');
            return this.processDirectional(baseClass, 'rtl');
        }
        
        if (className.startsWith('ltr:')) {
            const baseClass = className.replace('ltr:', '');
            return this.processDirectional(baseClass, 'ltr');
        }
        
        // Container utilities
        if (className === 'container') {
            return this.processContainer();
        }
        
        return false;
    }
    
    processResponsiveClass(baseClass, breakpoint, minWidth) {
        // First, try to get the rules from the base class
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const mediaQuery = `@media (min-width: ${minWidth})`;
            const selector = `.${this.core.escapeSelector(`${breakpoint}:${baseClass}`)}`;
            const fullRule = `${mediaQuery} { ${selector} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert responsive rule:', e);
            }
        }
        
        return false;
    }
    
    processPseudoClass(baseClass, state) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            // Handle special cases
            let pseudoSelector = `:${state}`;
            
            // Form pseudo-classes that need input prefix
            const formStates = ['checked', 'disabled', 'enabled', 'required', 'invalid', 'valid'];
            const selector = formStates.includes(state)
                ? `input.${this.core.escapeSelector(`${state}:${baseClass}`)}${pseudoSelector}, select.${this.core.escapeSelector(`${state}:${baseClass}`)}${pseudoSelector}, textarea.${this.core.escapeSelector(`${state}:${baseClass}`)}${pseudoSelector}`
                : `.${this.core.escapeSelector(`${state}:${baseClass}`)}${pseudoSelector}`;
            
            const fullRule = `${selector} { ${rules} }`;
            
            try {
                this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert pseudo-class rule:', e);
            }
        }
        
        return false;
    }
    
    processPseudoElement(baseClass, element) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const selector = `.${this.core.escapeSelector(`${element}:${baseClass}`)}::${element}`;
            
            // Add content property for before/after
            let finalRules = rules;
            if (element === 'before' || element === 'after') {
                if (!rules.includes('content:')) {
                    finalRules = `content: ""; ${rules}`;
                }
            }
            
            const fullRule = `${selector} { ${finalRules} }`;
            
            try {
                this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert pseudo-element rule:', e);
            }
        }
        
        return false;
    }
    
    processGroupModifier(baseClass, state) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const selector = `.group:${state} .${this.core.escapeSelector(`group-${state}:${baseClass}`)}`;
            const fullRule = `${selector} { ${rules} }`;
            
            try {
                this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert group modifier rule:', e);
            }
        }
        
        return false;
    }
    
    processPeerModifier(className) {
        // Extract peer state and base class
        const match = className.match(/^peer-(.+?):(.+)$/);
        if (match) {
            const [, state, baseClass] = match;
            const rules = this.extractRulesFromClass(baseClass);
            
            if (rules) {
                const selector = `.peer:${state} ~ .${this.core.escapeSelector(className)}`;
                const fullRule = `${selector} { ${rules} }`;
                
                try {
                    this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                    return true;
                } catch (e) {
                    console.warn('Failed to insert peer modifier rule:', e);
                }
            }
        }
        
        return false;
    }
    
    processDarkMode(baseClass) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            // Support both class and media query strategies
            const classSelector = `.dark .${this.core.escapeSelector(`dark:${baseClass}`)}`;
            const mediaSelector = `@media (prefers-color-scheme: dark) { .${this.core.escapeSelector(`dark:${baseClass}`)} { ${rules} } }`;
            
            try {
                // Add class-based dark mode
                this.core.styleSheet.insertRule(`${classSelector} { ${rules} }`, this.core.styleSheet.cssRules.length);
                
                // Also add media query support
                this.core.styleSheet.insertRule(mediaSelector, this.core.styleSheet.cssRules.length);
                
                return true;
            } catch (e) {
                console.warn('Failed to insert dark mode rule:', e);
            }
        }
        
        return false;
    }
    
    processLightMode(baseClass) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const classSelector = `.light .${this.core.escapeSelector(`light:${baseClass}`)}`;
            const mediaSelector = `@media (prefers-color-scheme: light) { .${this.core.escapeSelector(`light:${baseClass}`)} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(`${classSelector} { ${rules} }`, this.core.styleSheet.cssRules.length);
                this.core.styleSheet.insertRule(mediaSelector, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert light mode rule:', e);
            }
        }
        
        return false;
    }
    
    processPrintMode(baseClass) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const printRule = `@media print { .${this.core.escapeSelector(`print:${baseClass}`)} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(printRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert print rule:', e);
            }
        }
        
        return false;
    }
    
    processScreenReader() {
        const srOnlyRules = `
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border-width: 0;
        `;
        
        this.core.addRule('sr-only', srOnlyRules);
        return true;
    }
    
    processNotScreenReader() {
        const notSrOnlyRules = `
            position: static;
            width: auto;
            height: auto;
            padding: 0;
            margin: 0;
            overflow: visible;
            clip: auto;
            white-space: normal;
        `;
        
        this.core.addRule('not-sr-only', notSrOnlyRules);
        return true;
    }
    
    processMotionSafe(baseClass) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const motionRule = `@media (prefers-reduced-motion: no-preference) { .${this.core.escapeSelector(`motion-safe:${baseClass}`)} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(motionRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert motion-safe rule:', e);
            }
        }
        
        return false;
    }
    
    processMotionReduce(baseClass) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const motionRule = `@media (prefers-reduced-motion: reduce) { .${this.core.escapeSelector(`motion-reduce:${baseClass}`)} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(motionRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert motion-reduce rule:', e);
            }
        }
        
        return false;
    }
    
    processOrientation(baseClass, orientation) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const orientationRule = `@media (orientation: ${orientation}) { .${this.core.escapeSelector(`${orientation}:${baseClass}`)} { ${rules} } }`;
            
            try {
                this.core.styleSheet.insertRule(orientationRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert orientation rule:', e);
            }
        }
        
        return false;
    }
    
    processContainerQuery(className) {
        // Parse container query syntax: @container-name:size:class
        const match = className.match(/^@([^:]+):([^:]+):(.+)$/);
        if (match) {
            const [, containerName, size, baseClass] = match;
            const rules = this.extractRulesFromClass(baseClass);
            
            if (rules) {
                const containerRule = `@container ${containerName} (min-width: ${size}) { .${this.core.escapeSelector(className)} { ${rules} } }`;
                
                try {
                    this.core.styleSheet.insertRule(containerRule, this.core.styleSheet.cssRules.length);
                    return true;
                } catch (e) {
                    console.warn('Failed to insert container query rule:', e);
                }
            }
        }
        
        return false;
    }
    
    processDirectional(baseClass, direction) {
        const rules = this.extractRulesFromClass(baseClass);
        
        if (rules) {
            const selector = `[dir="${direction}"] .${this.core.escapeSelector(`${direction}:${baseClass}`)}`;
            const fullRule = `${selector} { ${rules} }`;
            
            try {
                this.core.styleSheet.insertRule(fullRule, this.core.styleSheet.cssRules.length);
                return true;
            } catch (e) {
                console.warn('Failed to insert directional rule:', e);
            }
        }
        
        return false;
    }
    
    processContainer() {
        const containerRules = `
            width: 100%;
            margin-right: auto;
            margin-left: auto;
            padding-right: 1rem;
            padding-left: 1rem;
        `;
        
        this.core.addRule('container', containerRules);
        
        // Add responsive max-widths
        const maxWidths = {
            'xs': '475px',
            'sm': '640px',
            'md': '768px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1536px',
            '3xl': '1920px'
        };
        
        for (const [breakpoint, maxWidth] of Object.entries(maxWidths)) {
            const mediaQuery = `@media (min-width: ${this.breakpoints[breakpoint] || maxWidth})`;
            const rule = `${mediaQuery} { .container { max-width: ${maxWidth}; } }`;
            
            try {
                this.core.styleSheet.insertRule(rule, this.core.styleSheet.cssRules.length);
            } catch (e) {
                console.warn('Failed to insert container responsive rule:', e);
            }
        }
        
        return true;
    }
    
    extractRulesFromClass(className) {
        // Check if we've already processed this class
        if (this.processedRules.has(className)) {
            return this.processedRules.get(className);
        }
        
        // Try to process the class with other modules
        for (const module of this.core.modules) {
            if (module !== this && module.process) {
                // Create a temporary style element to capture the rules
                const tempStyleId = `chalees-temp-${Date.now()}`;
                const tempStyle = document.createElement('style');
                tempStyle.id = tempStyleId;
                document.head.appendChild(tempStyle);
                
                const originalStyleSheet = this.core.styleSheet;
                this.core.styleSheet = tempStyle.sheet;
                
                // Process the class
                const processed = module.process(className);
                
                if (processed && tempStyle.sheet.cssRules.length > 0) {
                    // Extract the rules
                    const rule = tempStyle.sheet.cssRules[0];
                    let cssText = rule.style ? rule.style.cssText : '';
                    
                    // If it's a full rule, extract just the declarations
                    if (rule.cssText) {
                        const match = rule.cssText.match(/\{([^}]+)\}/);
                        if (match) {
                            cssText = match[1].trim();
                        }
                    }
                    
                    // Restore original stylesheet and cleanup
                    this.core.styleSheet = originalStyleSheet;
                    document.head.removeChild(tempStyle);
                    
                    // Cache the result
                    this.processedRules.set(className, cssText);
                    return cssText;
                }
                
                // Restore and cleanup
                this.core.styleSheet = originalStyleSheet;
                document.head.removeChild(tempStyle);
            }
        }
        
        return null;
    }
    
    // Helper method to combine multiple modifiers
    combineModifiers(modifiers, baseClass) {
        let selector = '';
        let mediaQueries = [];
        
        for (const modifier of modifiers) {
            if (this.breakpoints[modifier]) {
                mediaQueries.push(`(min-width: ${this.breakpoints[modifier]})`);
            } else if (modifier === 'dark') {
                selector = `.dark ${selector}`;
            } else if (modifier.startsWith('hover') || modifier.startsWith('focus')) {
                selector += `:${modifier}`;
            }
        }
        
        return { selector, mediaQueries };
    }
}