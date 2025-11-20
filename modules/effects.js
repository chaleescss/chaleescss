// chaleescss/modules/effects.js
export default class EffectsModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Box shadow
        if (className.startsWith('shadow')) {
            return this.processBoxShadow(className);
        }
        
        // Opacity
        if (className.startsWith('opacity-')) {
            return this.processOpacity(className);
        }
        
        // Mix blend mode
        if (className.startsWith('mix-blend-')) {
            return this.processMixBlend(className);
        }
        
        // Background blend mode
        if (className.startsWith('bg-blend-')) {
            return this.processBackgroundBlend(className);
        }
        
        return false;
    }
    
    processBoxShadow(className) {
        const shadows = {
            'shadow-sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            'shadow': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
            'shadow-md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            'shadow-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            'shadow-xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
            'shadow-2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
            'shadow-inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
            'shadow-none': '0 0 #0000'
        };
        
        if (shadows[className]) {
            this.core.addRule(className, `box-shadow: ${shadows[className]};`);
            return true;
        }
        
        // Handle arbitrary values
        if (className.startsWith('shadow-[') && className.endsWith(']')) {
            const value = this.core.parseValue(className.replace('shadow-', ''));
            this.core.addRule(className, `box-shadow: ${value};`);
            return true;
        }
        
        return false;
    }
    
    processOpacity(className) {
        const value = className.replace('opacity-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `opacity: ${customValue};`);
            return true;
        }
        
        // Handle percentage values
        const opacity = parseInt(value);
        if (!isNaN(opacity) && opacity >= 0 && opacity <= 100) {
            this.core.addRule(className, `opacity: ${opacity / 100};`);
            return true;
        }
        
        return false;
    }
    
    processMixBlend(className) {
        const modes = {
            'mix-blend-normal': 'normal',
            'mix-blend-multiply': 'multiply',
            'mix-blend-screen': 'screen',
            'mix-blend-overlay': 'overlay',
            'mix-blend-darken': 'darken',
            'mix-blend-lighten': 'lighten',
            'mix-blend-color-dodge': 'color-dodge',
            'mix-blend-color-burn': 'color-burn',
            'mix-blend-hard-light': 'hard-light',
            'mix-blend-soft-light': 'soft-light',
            'mix-blend-difference': 'difference',
            'mix-blend-exclusion': 'exclusion',
            'mix-blend-hue': 'hue',
            'mix-blend-saturation': 'saturation',
            'mix-blend-color': 'color',
            'mix-blend-luminosity': 'luminosity',
            'mix-blend-plus-lighter': 'plus-lighter'
        };
        
        if (modes[className]) {
            this.core.addRule(className, `mix-blend-mode: ${modes[className]};`);
            return true;
        }
        
        return false;
    }
    
    processBackgroundBlend(className) {
        const modes = {
            'bg-blend-normal': 'normal',
            'bg-blend-multiply': 'multiply',
            'bg-blend-screen': 'screen',
            'bg-blend-overlay': 'overlay',
            'bg-blend-darken': 'darken',
            'bg-blend-lighten': 'lighten',
            'bg-blend-color-dodge': 'color-dodge',
            'bg-blend-color-burn': 'color-burn',
            'bg-blend-hard-light': 'hard-light',
            'bg-blend-soft-light': 'soft-light',
            'bg-blend-difference': 'difference',
            'bg-blend-exclusion': 'exclusion',
            'bg-blend-hue': 'hue',
            'bg-blend-saturation': 'saturation',
            'bg-blend-color': 'color',
            'bg-blend-luminosity': 'luminosity'
        };
        
        if (modes[className]) {
            this.core.addRule(className, `background-blend-mode: ${modes[className]};`);
            return true;
        }
        
        return false;
    }
}