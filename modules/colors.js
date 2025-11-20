// chaleescss/modules/colors.js
import { defaultColors } from '../config/colors.js';

export default class ColorModule {
    constructor(core) {
        this.core = core;
        this.colors = defaultColors;
    }
    
    process(className) {
        // Background colors
        if (className.startsWith('bg-')) {
            return this.processBackground(className);
        }
        
        // Text colors
        if (className.startsWith('text-')) {
            return this.processText(className);
        }
        
        // Border colors
        if (className.startsWith('border-')) {
            return this.processBorder(className);
        }
        
        // Ring colors
        if (className.startsWith('ring-')) {
            return this.processRing(className);
        }
        
        // Outline colors
        if (className.startsWith('outline-')) {
            return this.processOutline(className);
        }
        
        return false;
    }
    
    processBackground(className) {
        const opacityData = this.core.parseOpacity(className);
        const baseClass = opacityData ? opacityData.baseClass : className;
        const parts = baseClass.replace('bg-', '').split('-');
        
        // Handle arbitrary values
        if (parts[0].startsWith('[')) {
            const color = this.core.parseValue(parts.join('-'));
            const opacity = opacityData ? opacityData.opacity : 1;
            const rule = opacity < 1 
                ? `background-color: ${this.addOpacityToColor(color, opacity)};`
                : `background-color: ${color};`;
            this.core.addRule(className, rule);
            return true;
        }
        
        // Handle opacity utilities bg-op-50
        if (parts[0] === 'op' && parts[1]) {
            const opacity = parseInt(parts[1]) / 100;
            this.core.addRule(className, `background-opacity: ${opacity};`);
            return true;
        }
        
        // Handle predefined colors
        const color = this.getColor(parts);
        if (color) {
            const opacity = opacityData ? opacityData.opacity : 1;
            const rule = opacity < 1
                ? `background-color: ${this.hexToRgba(color, opacity)};`
                : `background-color: ${color};`;
            this.core.addRule(className, rule);
            return true;
        }
        
        // Handle special background utilities
        if (baseClass === 'bg-transparent') {
            this.core.addRule(className, 'background-color: transparent;');
            return true;
        }
        
        if (baseClass === 'bg-current') {
            this.core.addRule(className, 'background-color: currentColor;');
            return true;
        }
        
        return false;
    }
    
    processText(className) {
        const opacityData = this.core.parseOpacity(className);
        const baseClass = opacityData ? opacityData.baseClass : className;
        const parts = baseClass.replace('text-', '').split('-');
        
        // Handle arbitrary values
        if (parts[0].startsWith('[')) {
            const color = this.core.parseValue(parts.join('-'));
            const opacity = opacityData ? opacityData.opacity : 1;
            const rule = opacity < 1
                ? `color: ${this.addOpacityToColor(color, opacity)};`
                : `color: ${color};`;
            this.core.addRule(className, rule);
            return true;
        }
        
        // Handle opacity utilities text-op-50
        if (parts[0] === 'op' && parts[1]) {
            const opacity = parseInt(parts[1]) / 100;
            this.core.addRule(className, `opacity: ${opacity};`);
            return true;
        }
        
        // Handle predefined colors
        const color = this.getColor(parts);
        if (color) {
            const opacity = opacityData ? opacityData.opacity : 1;
            const rule = opacity < 1
                ? `color: ${this.hexToRgba(color, opacity)};`
                : `color: ${color};`;
            this.core.addRule(className, rule);
            return true;
        }
        
        // Handle special text utilities
        if (baseClass === 'text-transparent') {
            this.core.addRule(className, 'color: transparent;');
            return true;
        }
        
        if (baseClass === 'text-current') {
            this.core.addRule(className, 'color: currentColor;');
            return true;
        }
        
        return false;
    }
    
    processBorder(className) {
        const parts = className.replace('border-', '').split('-');
        
        // Handle arbitrary values
        if (parts[0].startsWith('[')) {
            const color = this.core.parseValue(parts.join('-'));
            this.core.addRule(className, `border-color: ${color};`);
            return true;
        }
        
        // Handle predefined colors
        const color = this.getColor(parts);
        if (color) {
            this.core.addRule(className, `border-color: ${color};`);
            return true;
        }
        
        return false;
    }
    
    processRing(className) {
        const parts = className.replace('ring-', '').split('-');
        
        // Handle arbitrary values
        if (parts[0].startsWith('[')) {
            const color = this.core.parseValue(parts.join('-'));
            this.core.addRule(className, `--chalees-ring-color: ${color};`);
            return true;
        }
        
        // Handle predefined colors
        const color = this.getColor(parts);
        if (color) {
            this.core.addRule(className, `--chalees-ring-color: ${color};`);
            return true;
        }
        
        return false;
    }
    
    processOutline(className) {
        const parts = className.replace('outline-', '').split('-');
        
        // Handle arbitrary values
        if (parts[0].startsWith('[')) {
            const color = this.core.parseValue(parts.join('-'));
            this.core.addRule(className, `outline-color: ${color};`);
            return true;
        }
        
        // Handle predefined colors
        const color = this.getColor(parts);
        if (color) {
            this.core.addRule(className, `outline-color: ${color};`);
            return true;
        }
        
        return false;
    }
    
    getColor(parts) {
        const colorName = parts[0];
        const shade = parts[1];
        
        if (colorName === 'black') return '#000000';
        if (colorName === 'white') return '#ffffff';
        
        if (this.colors[colorName]) {
            if (shade && this.colors[colorName][shade]) {
                return this.colors[colorName][shade];
            }
            // Default to 500 shade if no shade specified
            return this.colors[colorName]['500'] || null;
        }
        
        return null;
    }
    
    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    addOpacityToColor(color, opacity) {
        if (color.startsWith('#')) {
            return this.hexToRgba(color, opacity);
        }
        if (color.startsWith('rgb')) {
            return color.replace('rgb', 'rgba').replace(')', `, ${opacity})`);
        }
        return color;
    }
}