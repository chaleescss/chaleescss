// index.js (perbaikan untuk error setTimeout)
import ChaleesCore from './core/engine.js';
import ResetModule from './modules/reset.js';
import ColorModule from './modules/colors.js';
import BackgroundModule from './modules/backgrounds.js';
import SpacingModule from './modules/spacing.js';
import TypographyModule from './modules/typography.js';
import LayoutModule from './modules/layout.js';
import SizingModule from './modules/sizing.js';
import FlexboxModule from './modules/flexbox.js';
import GridModule from './modules/grid.js';
import BorderModule from './modules/borders.js';
import EffectsModule from './modules/effects.js';
import TransformModule from './modules/transform.js';
import AnimationModule from './modules/animations.js';
import FilterModule from './modules/filters.js';
import TransitionModule from './modules/transitions.js';
import InteractivityModule from './modules/interactivity.js';
import ResponsiveModule from './modules/responsive.js';

class ChaleesCSS {
    constructor(config = {}) {
        this.version = '1.0.0';
        this.config = {
            prefix: '',
            important: false,
            separator: ':',
            reset: true,
            darkMode: 'class', // 'class' or 'media'
            theme: {
                extend: {}
            },
            corePlugins: {},
            plugins: [],
            ...config
        };
        
        this.core = new ChaleesCore(this.config);
        this.modules = [];
        this.customUtilities = new Map();
        this.processedClasses = new Set();
        
        // Initialize Reset Module FIRST before anything else
        if (this.config.reset) {
            this.resetModule = new ResetModule(this.core);
        }
        
        this.initializeModules();
        this.initialize();
        
        // Initialize plugins if any
        this.initializePlugins();
    }
    
    initializeModules() {
        // Order matters! ResponsiveModule should be last to handle all modifiers
        const moduleClasses = [
            ColorModule,
            BackgroundModule,
            SpacingModule,
            TypographyModule,
            LayoutModule,
            SizingModule,
            FlexboxModule,
            GridModule,
            BorderModule,
            EffectsModule,
            TransformModule,
            AnimationModule,
            FilterModule,
            TransitionModule,
            InteractivityModule,
            ResponsiveModule // Must be last!
        ];
        
        // Initialize modules based on config
        this.modules = moduleClasses
            .filter(ModuleClass => {
                const moduleName = ModuleClass.name.replace('Module', '').toLowerCase();
                return this.config.corePlugins[moduleName] !== false;
            })
            .map(ModuleClass => new ModuleClass(this.core));
        
        // Store reference to ResponsiveModule for other modules
        this.core.modules = this.modules;
    }
    
    initializePlugins() {
        if (this.config.plugins && Array.isArray(this.config.plugins)) {
            this.config.plugins.forEach(plugin => {
                if (typeof plugin === 'function') {
                    plugin({
                        addUtilities: this.addUtilities.bind(this),
                        addComponents: this.addComponents.bind(this),
                        addBase: this.addBase.bind(this),
                        addVariant: this.addVariant.bind(this),
                        config: this.config,
                        theme: (path) => this.getThemeValue(path),
                        corePlugins: (plugin) => this.config.corePlugins[plugin] !== false
                    });
                } else if (typeof plugin === 'object' && plugin.handler) {
                    plugin.handler({
                        addUtilities: this.addUtilities.bind(this),
                        addComponents: this.addComponents.bind(this),
                        addBase: this.addBase.bind(this),
                        config: plugin.config || {},
                        theme: (path) => this.getThemeValue(path)
                    });
                }
            });
        }
    }
    
    initialize() {
        // Performance optimization: batch DOM operations
        requestAnimationFrame(() => {
            // Auto-initialize on DOM ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.scan());
            } else {
                this.scan();
            }
            
            // Watch for DOM changes
            this.observeChanges();
            
            // Setup keyboard shortcuts
            this.setupKeyboardShortcuts();
            
            // Initialize performance monitoring in dev mode
            if (this.config.mode === 'development') {
                this.initializeDevTools();
            }
        });
    }
    
    scan() {
        const startTime = performance.now();
        const elements = document.querySelectorAll('[class]');
        const classesToProcess = new Set();
        
        // Collect all unique classes first
        elements.forEach(element => {
            if (element.className && typeof element.className === 'string') {
                const classes = element.className.split(/\s+/);
                classes.forEach(className => {
                    if (className && !this.processedClasses.has(className)) {
                        classesToProcess.add(className);
                    }
                });
            }
        });
        
        // Process classes in batches for better performance
        const classesArray = Array.from(classesToProcess);
        const batchSize = 50;
        
        const processBatch = (index) => {
            const batch = classesArray.slice(index, index + batchSize);
            batch.forEach(className => {
                this.processClass(className);
                this.processedClasses.add(className);
            });
            
            if (index + batchSize < classesArray.length) {
                requestAnimationFrame(() => processBatch(index + batchSize));
            } else {
                const endTime = performance.now();
                if (this.config.mode === 'development') {
                    console.log(`ChaleesCSS: Processed ${classesArray.length} classes in ${(endTime - startTime).toFixed(2)}ms`);
                }
            }
        };
        
        if (classesArray.length > 0) {
            processBatch(0);
        }
    }
    
    processClass(className) {
        // Skip if already processed
        if (this.processedClasses.has(className)) {
            return;
        }
        
        // Check custom utilities first
        if (this.customUtilities.has(className)) {
            const rules = this.customUtilities.get(className);
            this.core.addRule(className, rules);
            return;
        }
        
        // Process with modules
        for (const module of this.modules) {
            if (module.process && module.process(className)) {
                break;
            }
        }
    }
    
    observeChanges() {
        // Debounce mutation handling for better performance
        let mutationTimeout;
        
        const handleMutations = (mutations) => {
            clearTimeout(mutationTimeout);
            
            // FIX: setTimeout requires a callback function as first parameter
            mutationTimeout = setTimeout(() => {
                const classesToProcess = new Set();
                
                mutations.forEach(mutation => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        const target = mutation.target;
                        if (target.className && typeof target.className === 'string') {
                            const classes = target.className.split(/\s+/);
                            classes.forEach(className => {
                                if (className && !this.processedClasses.has(className)) {
                                    classesToProcess.add(className);
                                }
                            });
                        }
                    } else if (mutation.addedNodes.length) {
                        mutation.addedNodes.forEach(node => {
                            if (node.nodeType === 1) {
                                const elements = [node];
                                if (node.querySelectorAll) {
                                    elements.push(...node.querySelectorAll('[class]'));
                                }
                                
                                elements.forEach(element => {
                                    if (element.className && typeof element.className === 'string') {
                                        const classes = element.className.split(/\s+/);
                                        classes.forEach(className => {
                                            if (className && !this.processedClasses.has(className)) {
                                                classesToProcess.add(className);
                                            }
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
                
                classesToProcess.forEach(className => {
                    this.processClass(className);
                    this.processedClasses.add(className);
                });
            }, 10); // Delay in milliseconds
        };
        
        const observer = new MutationObserver(handleMutations);
        
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class']
        });
        
        this.observer = observer;
    }
    
    setupKeyboardShortcuts() {
        if (this.config.shortcuts !== false) {
            document.addEventListener('keydown', (e) => {
                // Ctrl/Cmd + Shift + C: Toggle ChaleesCSS debug mode
                if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
                    e.preventDefault();
                    this.toggleDebugMode();
                }
                
                // Ctrl/Cmd + Shift + R: Refresh ChaleesCSS
                if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'R') {
                    e.preventDefault();
                    this.refresh();
                }
            });
        }
    }
    
    initializeDevTools() {
        // Add debug panel
        const debugPanel = document.createElement('div');
        debugPanel.id = 'chalees-debug';
        debugPanel.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 15px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 12px;
            z-index: 99999;
            display: none;
            max-width: 300px;
        `;
        debugPanel.innerHTML = `
            <div style="margin-bottom: 10px; font-weight: bold;">ChaleesCSS Debug</div>
            <div>Classes: <span id="chalees-class-count">0</span></div>
            <div>Rules: <span id="chalees-rule-count">0</span></div>
            <div>Size: <span id="chalees-size">0KB</span></div>
        `;
        document.body.appendChild(debugPanel);
        
        this.debugPanel = debugPanel;
        this.updateDebugInfo();
    }
    
    updateDebugInfo() {
        if (this.debugPanel) {
            const classCount = this.processedClasses.size;
            const ruleCount = this.core.styleSheet?.cssRules?.length || 0;
            const size = this.calculateStyleSize();
            
            const classCountElement = document.getElementById('chalees-class-count');
            const ruleCountElement = document.getElementById('chalees-rule-count');
            const sizeElement = document.getElementById('chalees-size');
            
            if (classCountElement) classCountElement.textContent = classCount.toString();
            if (ruleCountElement) ruleCountElement.textContent = ruleCount.toString();
            if (sizeElement) sizeElement.textContent = size;
        }
    }
    
    calculateStyleSize() {
        if (!this.core.styleSheet) return '0KB';
        
        let totalSize = 0;
        try {
            for (let i = 0; i < this.core.styleSheet.cssRules.length; i++) {
                totalSize += this.core.styleSheet.cssRules[i].cssText.length;
            }
        } catch (e) {
            // Handle cross-origin or other access errors
            return 'N/A';
        }
        
        return (totalSize / 1024).toFixed(2) + 'KB';
    }
    
    toggleDebugMode() {
        if (this.debugPanel) {
            this.debugPanel.style.display = 
                this.debugPanel.style.display === 'none' ? 'block' : 'none';
            this.updateDebugInfo();
        }
    }
    
    // Plugin API Methods
    addUtilities(utilities, options = {}) {
        Object.entries(utilities).forEach(([selector, rules]) => {
            const className = selector.replace('.', '');
            
            // Convert rules object to CSS string if needed
            let cssRules = rules;
            if (typeof rules === 'object' && !Array.isArray(rules)) {
                cssRules = Object.entries(rules)
                    .map(([prop, value]) => `${prop}: ${value}`)
                    .join('; ');
            }
            
            this.customUtilities.set(className, cssRules);
            
            if (options.respectPrefix && this.config.prefix) {
                this.customUtilities.set(`${this.config.prefix}${className}`, cssRules);
            }
            
            if (options.respectImportant && this.config.important) {
                // Add !important to all rules
                const importantRules = cssRules.replace(/;/g, ' !important;');
                this.customUtilities.set(className, importantRules);
            }
        });
    }
    
    addComponents(components) {
        Object.entries(components).forEach(([selector, rules]) => {
            const styleRules = typeof rules === 'string' ? rules : Object.entries(rules)
                .map(([prop, value]) => `${prop}: ${value}`)
                .join('; ');
            
            try {
                this.core.styleSheet.insertRule(
                    `${selector} { ${styleRules} }`,
                    this.core.styleSheet.cssRules.length
                );
            } catch (e) {
                console.warn('Failed to add component:', selector, e);
            }
        });
    }
    
    addBase(base) {
        Object.entries(base).forEach(([selector, rules]) => {
            const styleRules = typeof rules === 'string' ? rules : Object.entries(rules)
                .map(([prop, value]) => `${prop}: ${value}`)
                .join('; ');
            
            try {
                this.core.styleSheet.insertRule(
                    `${selector} { ${styleRules} }`,
                    0 // Insert at beginning for base styles
                );
            } catch (e) {
                console.warn('Failed to add base style:', selector, e);
            }
        });
    }
    
    addVariant(name, handler) {
        // Add custom variant support
        this.modules.push({
            process: (className) => {
                if (className.startsWith(`${name}:`)) {
                    const baseClass = className.replace(`${name}:`, '');
                    return handler(baseClass, this.core);
                }
                return false;
            }
        });
    }
    
    getThemeValue(path) {
        const keys = path.split('.');
        let value = this.config.theme;
        
        for (const key of keys) {
            value = value?.[key];
        }
        
        return value;
    }
    
    // Public API Methods
    disableReset() {
        const resetElement = document.getElementById('chalees-reset');
        if (resetElement) {
            resetElement.disabled = true;
        }
    }
    
    enableReset() {
        const resetElement = document.getElementById('chalees-reset');
        if (resetElement) {
            resetElement.disabled = false;
        }
    }
    
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        // Re-initialize if reset config changed
        if ('reset' in newConfig) {
            if (newConfig.reset && !this.resetModule) {
                this.resetModule = new ResetModule(this.core);
            } else if (!newConfig.reset && this.resetModule) {
                this.disableReset();
            }
        }
        
        // Refresh if needed
        if (newConfig.refresh) {
            this.refresh();
        }
    }
    
    addCustomStyles(styles) {
        const customStyleElement = document.createElement('style');
        customStyleElement.id = `chalees-custom-${Date.now()}`;
        customStyleElement.textContent = styles;
        document.head.appendChild(customStyleElement);
    }
    
    refresh() {
        // Clear processed classes and rescan
        this.processedClasses.clear();
        this.scan();
        
        if (this.config.mode === 'development') {
            console.log('ChaleesCSS: Refreshed successfully');
        }
    }
    
    destroy() {
        // Stop observing
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Remove all generated styles
        const styleElements = document.querySelectorAll('[id^="chalees-"]');
        styleElements.forEach(el => el.remove());
        
        // Clear internal state
        this.processedClasses.clear();
        this.customUtilities.clear();
        this.modules = [];
        
        // Remove from global
        if (typeof window !== 'undefined') {
            delete window.ChaleesCSS;
            delete window.chaleescss;
        }
        
        if (this.config.mode === 'development') {
            console.log('ChaleesCSS: Destroyed');
        }
    }
    
    // Utility method for debugging
    getStats() {
        return {
            version: this.version,
            processedClasses: this.processedClasses.size,
            customUtilities: this.customUtilities.size,
            rules: this.core.styleSheet?.cssRules?.length || 0,
            modules: this.modules.length,
            size: this.calculateStyleSize(),
            config: this.config
        };
    }
}

// Auto-initialize with default config
// Check if we're in Node.js or browser environment
const isNode = typeof process !== 'undefined' && process.versions && process.versions.node;
const chaleescss = new ChaleesCSS({ 
    reset: true,
    mode: isNode ? 'production' : (typeof window !== 'undefined' && window.location?.hostname === 'localhost' ? 'development' : 'production')
});

// Make available globally
if (typeof window !== 'undefined') {
    window.ChaleesCSS = ChaleesCSS;
    window.chaleescss = chaleescss;
    
    // Add version info
    window.chaleescss.version = '1.0.0';
    
    // Log initialization in development
    if (chaleescss.config.mode === 'development') {
        console.log(
            `%cChaleesCSS v${chaleescss.version}`,
            'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold;'
        );
        console.log('Documentation: https://chaleescss.com');
        console.log('Press Ctrl+Shift+C to toggle debug mode');
    }
}

// Export for module systems
export default ChaleesCSS;
export { chaleescss };