// chaleescss/modules/grid.js
export default class GridModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Grid template columns
        if (className.startsWith('grid-cols-')) {
            return this.processGridCols(className);
        }
        
        // Grid template rows
        if (className.startsWith('grid-rows-')) {
            return this.processGridRows(className);
        }
        
        // Grid column span
        if (className.startsWith('col-')) {
            return this.processColSpan(className);
        }
        
        // Grid row span
        if (className.startsWith('row-')) {
            return this.processRowSpan(className);
        }
        
        // Grid flow
        if (className.startsWith('grid-flow-')) {
            return this.processGridFlow(className);
        }
        
        // Grid auto cols/rows
        if (className.startsWith('auto-cols-') || className.startsWith('auto-rows-')) {
            return this.processAutoGrid(className);
        }
        
        // Place content/items/self
        if (className.startsWith('place-')) {
            return this.processPlace(className);
        }
        
        return false;
    }
    
    processGridCols(className) {
        const value = className.replace('grid-cols-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `grid-template-columns: ${customValue};`);
            return true;
        }
        
        // Handle none
        if (value === 'none') {
            this.core.addRule(className, 'grid-template-columns: none;');
            return true;
        }
        
        // Handle subgrid
        if (value === 'subgrid') {
            this.core.addRule(className, 'grid-template-columns: subgrid;');
            return true;
        }
        
        // Handle numeric values (1-12)
        const num = parseInt(value);
        if (!isNaN(num) && num >= 1 && num <= 12) {
            this.core.addRule(className, `grid-template-columns: repeat(${num}, minmax(0, 1fr));`);
            return true;
        }
        
        return false;
    }
    
    processGridRows(className) {
        const value = className.replace('grid-rows-', '');
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `grid-template-rows: ${customValue};`);
            return true;
        }
        
        // Handle none
        if (value === 'none') {
            this.core.addRule(className, 'grid-template-rows: none;');
            return true;
        }
        
        // Handle subgrid
        if (value === 'subgrid') {
            this.core.addRule(className, 'grid-template-rows: subgrid;');
            return true;
        }
        
        // Handle numeric values (1-12)
        const num = parseInt(value);
        if (!isNaN(num) && num >= 1 && num <= 12) {
            this.core.addRule(className, `grid-template-rows: repeat(${num}, minmax(0, 1fr));`);
            return true;
        }
        
        return false;
    }
    
    processColSpan(className) {
        const parts = className.split('-');
        
        // col-span-*
        if (parts[0] === 'col' && parts[1] === 'span') {
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `grid-column: span ${customValue} / span ${customValue};`);
                return true;
            }
            
            // Special values
            if (value === 'auto') {
                this.core.addRule(className, 'grid-column: auto;');
                return true;
            }
            
            if (value === 'full') {
                this.core.addRule(className, 'grid-column: 1 / -1;');
                return true;
            }
            
            // Numeric values
            const num = parseInt(value);
            if (!isNaN(num)) {
                this.core.addRule(className, `grid-column: span ${num} / span ${num};`);
                return true;
            }
        }
        
        // col-start-* and col-end-*
        if (parts[0] === 'col' && (parts[1] === 'start' || parts[1] === 'end')) {
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                const property = parts[1] === 'start' ? 'grid-column-start' : 'grid-column-end';
                this.core.addRule(className, `${property}: ${customValue};`);
                return true;
            }
            
            // Auto value
            if (value === 'auto') {
                const property = parts[1] === 'start' ? 'grid-column-start' : 'grid-column-end';
                this.core.addRule(className, `${property}: auto;`);
                return true;
            }
            
            // Numeric values
            const num = parseInt(value);
            if (!isNaN(num)) {
                const property = parts[1] === 'start' ? 'grid-column-start' : 'grid-column-end';
                this.core.addRule(className, `${property}: ${num};`);
                return true;
            }
        }
        
        return false;
    }
    
    processRowSpan(className) {
        const parts = className.split('-');
        
        // row-span-*
        if (parts[0] === 'row' && parts[1] === 'span') {
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `grid-row: span ${customValue} / span ${customValue};`);
                return true;
            }
            
            // Special values
            if (value === 'auto') {
                this.core.addRule(className, 'grid-row: auto;');
                return true;
            }
            
            if (value === 'full') {
                this.core.addRule(className, 'grid-row: 1 / -1;');
                return true;
            }
            
            // Numeric values
            const num = parseInt(value);
            if (!isNaN(num)) {
                this.core.addRule(className, `grid-row: span ${num} / span ${num};`);
                return true;
            }
        }
        
        // row-start-* and row-end-*
        if (parts[0] === 'row' && (parts[1] === 'start' || parts[1] === 'end')) {
            const value = parts.slice(2).join('-');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                const property = parts[1] === 'start' ? 'grid-row-start' : 'grid-row-end';
                this.core.addRule(className, `${property}: ${customValue};`);
                return true;
            }
            
            // Auto value
            if (value === 'auto') {
                const property = parts[1] === 'start' ? 'grid-row-start' : 'grid-row-end';
                this.core.addRule(className, `${property}: auto;`);
                return true;
            }
            
            // Numeric values
            const num = parseInt(value);
            if (!isNaN(num)) {
                const property = parts[1] === 'start' ? 'grid-row-start' : 'grid-row-end';
                this.core.addRule(className, `${property}: ${num};`);
                return true;
            }
        }
        
        return false;
    }
    
    processGridFlow(className) {
        const flowValues = {
            'grid-flow-row': 'grid-auto-flow: row;',
            'grid-flow-col': 'grid-auto-flow: column;',
            'grid-flow-dense': 'grid-auto-flow: dense;',
            'grid-flow-row-dense': 'grid-auto-flow: row dense;',
            'grid-flow-col-dense': 'grid-auto-flow: column dense;'
        };
        
        if (flowValues[className]) {
            this.core.addRule(className, flowValues[className]);
            return true;
        }
        
        return false;
    }
    
    processAutoGrid(className) {
        const isCol = className.startsWith('auto-cols-');
        const value = className.replace(isCol ? 'auto-cols-' : 'auto-rows-', '');
        const property = isCol ? 'grid-auto-columns' : 'grid-auto-rows';
        
        // Handle arbitrary values
        if (value.startsWith('[') && value.endsWith(']')) {
            const customValue = this.core.parseValue(value);
            this.core.addRule(className, `${property}: ${customValue};`);
            return true;
        }
        
        const autoValues = {
            'auto': 'auto',
            'min': 'min-content',
            'max': 'max-content',
            'fr': 'minmax(0, 1fr)'
        };
        
        if (autoValues[value]) {
            this.core.addRule(className, `${property}: ${autoValues[value]};`);
            return true;
        }
        
        return false;
    }
    
    processPlace(className) {
        const parts = className.split('-');
        
        // place-content-*
        if (parts[0] === 'place' && parts[1] === 'content') {
            const value = parts[2];
            const placeValues = {
                'center': 'place-content: center;',
                'start': 'place-content: start;',
                'end': 'place-content: end;',
                'between': 'place-content: space-between;',
                'around': 'place-content: space-around;',
                'evenly': 'place-content: space-evenly;',
                'stretch': 'place-content: stretch;',
                'baseline': 'place-content: baseline;'
            };
            
            if (placeValues[value]) {
                this.core.addRule(className, placeValues[value]);
                return true;
            }
        }
        
        // place-items-*
        if (parts[0] === 'place' && parts[1] === 'items') {
            const value = parts[2];
            const placeValues = {
                'center': 'place-items: center;',
                'start': 'place-items: start;',
                'end': 'place-items: end;',
                'stretch': 'place-items: stretch;',
                'baseline': 'place-items: baseline;'
            };
            
            if (placeValues[value]) {
                this.core.addRule(className, placeValues[value]);
                return true;
            }
        }
        
        // place-self-*
        if (parts[0] === 'place' && parts[1] === 'self') {
            const value = parts[2];
            const placeValues = {
                'auto': 'place-self: auto;',
                'center': 'place-self: center;',
                'start': 'place-self: start;',
                'end': 'place-self: end;',
                'stretch': 'place-self: stretch;'
            };
            
            if (placeValues[value]) {
                this.core.addRule(className, placeValues[value]);
                return true;
            }
        }
        
        return false;
    }
}