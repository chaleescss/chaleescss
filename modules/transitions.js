// chaleescss/modules/transitions.js
export default class TransitionModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Transition property
        if (className.startsWith('transition')) {
            return this.processTransition(className);
        }
        
        // Duration
        if (className.startsWith('duration-')) {
            return this.processDuration(className);
        }
        
        // Timing function
        if (className.startsWith('ease-')) {
            return this.processEasing(className);
        }
        
        // Delay
        if (className.startsWith('delay-')) {
            return this.processDelay(className);
        }
        
        return false;
    }
    
    processTransition(className) {
        const transitions = {
            'transition-none': 'transition-property: none;',
            'transition-all': 'transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;',
            'transition': 'transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;',
            'transition-colors': 'transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;',
            'transition-opacity': 'transition-property: opacity; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;',
            'transition-shadow': 'transition-property: box-shadow; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;',
            'transition-transform': 'transition-property: transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;'
        };
        
        if (transitions[className]) {
            this.core.addRule(className, transitions[className]);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('transition-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('transition-', ''));
            this.core.addRule(className, `transition-property: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processDuration(className) {
        const value = className.replace('duration-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `transition-duration: ${customValue};`);
            return true;
        }
        
        // Handle predefined values
        const durations = {
            '0': '0s',
            '75': '75ms',
            '100': '100ms',
            '150': '150ms',
            '200': '200ms',
            '300': '300ms',
            '500': '500ms',
            '700': '700ms',
            '1000': '1000ms'
        };
        
        if (durations[value]) {
            this.core.addRule(className, `transition-duration: ${durations[value]};`);
            return true;
        }
        
        return false;
    }
    
    processEasing(className) {
        const easings = {
            'ease-linear': 'transition-timing-function: linear;',
            'ease-in': 'transition-timing-function: cubic-bezier(0.4, 0, 1, 1);',
            'ease-out': 'transition-timing-function: cubic-bezier(0, 0, 0.2, 1);',
            'ease-in-out': 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);'
        };
        
        if (easings[className]) {
            this.core.addRule(className, easings[className]);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('ease-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('ease-', ''));
            this.core.addRule(className, `transition-timing-function: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processDelay(className) {
        const value = className.replace('delay-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `transition-delay: ${customValue};`);
            return true;
        }
        
        // Handle predefined values
        const delays = {
            '0': '0s',
            '75': '75ms',
            '100': '100ms',
            '150': '150ms',
            '200': '200ms',
            '300': '300ms',
            '500': '500ms',
            '700': '700ms',
            '1000': '1000ms'
        };
        
        if (delays[value]) {
            this.core.addRule(className, `transition-delay: ${delays[value]};`);
            return true;
        }
        
        return false;
    }
}