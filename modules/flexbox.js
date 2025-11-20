// chaleescss/modules/flexbox.js
export default class FlexboxModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Flex direction
        if (this.processFlexDirection(className)) return true;
        
        // Flex wrap
        if (this.processFlexWrap(className)) return true;
        
        // Flex
        if (this.processFlex(className)) return true;
        
        // Justify content
        if (this.processJustifyContent(className)) return true;
        
        // Align items
        if (this.processAlignItems(className)) return true;
        
        // Align content
        if (this.processAlignContent(className)) return true;
        
        // Align self
        if (this.processAlignSelf(className)) return true;
        
        // Order
        if (this.processOrder(className)) return true;
        
        // Flex grow/shrink
        if (this.processFlexGrowShrink(className)) return true;
        
        return false;
    }
    
    processFlexDirection(className) {
        const directions = {
            'flex-row': 'flex-direction: row;',
            'flex-row-reverse': 'flex-direction: row-reverse;',
            'flex-col': 'flex-direction: column;',
            'flex-col-reverse': 'flex-direction: column-reverse;'
        };
        
        if (directions[className]) {
            this.core.addRule(className, directions[className]);
            return true;
        }
        
        return false;
    }
    
    processFlexWrap(className) {
        const wraps = {
            'flex-wrap': 'flex-wrap: wrap;',
            'flex-wrap-reverse': 'flex-wrap: wrap-reverse;',
            'flex-nowrap': 'flex-wrap: nowrap;'
        };
        
        if (wraps[className]) {
            this.core.addRule(className, wraps[className]);
            return true;
        }
        
        return false;
    }
    
    processFlex(className) {
        if (className.startsWith('flex-')) {
            const value = className.replace('flex-', '');
            
            const flexValues = {
                '1': 'flex: 1 1 0%;',
                'auto': 'flex: 1 1 auto;',
                'initial': 'flex: 0 1 auto;',
                'none': 'flex: none;'
            };
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `flex: ${customValue};`);
                return true;
            }
            
            if (flexValues[value]) {
                this.core.addRule(className, flexValues[value]);
                return true;
            }
        }
        
        return false;
    }
    
    processJustifyContent(className) {
        if (className.startsWith('justify-')) {
            const value = className.replace('justify-', '');
            
            const justifyValues = {
                'normal': 'justify-content: normal;',
                'start': 'justify-content: flex-start;',
                'end': 'justify-content: flex-end;',
                'center': 'justify-content: center;',
                'between': 'justify-content: space-between;',
                'around': 'justify-content: space-around;',
                'evenly': 'justify-content: space-evenly;',
                'stretch': 'justify-content: stretch;'
            };
            
            if (justifyValues[value]) {
                this.core.addRule(className, justifyValues[value]);
                return true;
            }
        }
        
        return false;
    }
    
    processAlignItems(className) {
        if (className.startsWith('items-')) {
            const value = className.replace('items-', '');
            
            const alignValues = {
                'start': 'align-items: flex-start;',
                'end': 'align-items: flex-end;',
                'center': 'align-items: center;',
                'baseline': 'align-items: baseline;',
                'stretch': 'align-items: stretch;'
            };
            
            if (alignValues[value]) {
                this.core.addRule(className, alignValues[value]);
                return true;
            }
        }
        
        return false;
    }
    
    processAlignContent(className) {
        if (className.startsWith('content-')) {
            const value = className.replace('content-', '');
            
            const contentValues = {
                'normal': 'align-content: normal;',
                'center': 'align-content: center;',
                'start': 'align-content: flex-start;',
                'end': 'align-content: flex-end;',
                'between': 'align-content: space-between;',
                'around': 'align-content: space-around;',
                'evenly': 'align-content: space-evenly;',
                'baseline': 'align-content: baseline;',
                'stretch': 'align-content: stretch;'
            };
            
            if (contentValues[value]) {
                this.core.addRule(className, contentValues[value]);
                return true;
            }
        }
        
        return false;
    }
    
    processAlignSelf(className) {
        if (className.startsWith('self-')) {
            const value = className.replace('self-', '');
            
            const selfValues = {
                'auto': 'align-self: auto;',
                'start': 'align-self: flex-start;',
                'end': 'align-self: flex-end;',
                'center': 'align-self: center;',
                'stretch': 'align-self: stretch;',
                'baseline': 'align-self: baseline;'
            };
            
            if (selfValues[value]) {
                this.core.addRule(className, selfValues[value]);
                return true;
            }
        }
        
        return false;
    }
    
    processOrder(className) {
        if (className.startsWith('order-')) {
            const value = className.replace('order-', '');
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `order: ${customValue};`);
                return true;
            }
            
            const orderValues = {
                'first': '-9999',
                'last': '9999',
                'none': '0',
                '1': '1',
                '2': '2',
                '3': '3',
                '4': '4',
                '5': '5',
                '6': '6',
                '7': '7',
                '8': '8',
                '9': '9',
                '10': '10',
                '11': '11',
                '12': '12'
            };
            
            if (orderValues[value]) {
                this.core.addRule(className, `order: ${orderValues[value]};`);
                return true;
            }
        }
        
        return false;
    }
    
    processFlexGrowShrink(className) {
        // Flex grow
        if (className.startsWith('grow')) {
            const value = className.replace('grow-', '');
            
            if (className === 'grow') {
                this.core.addRule(className, 'flex-grow: 1;');
                return true;
            }
            
            if (className === 'grow-0') {
                this.core.addRule(className, 'flex-grow: 0;');
                return true;
            }
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `flex-grow: ${customValue};`);
                return true;
            }
        }
        
        // Flex shrink
        if (className.startsWith('shrink')) {
            const value = className.replace('shrink-', '');
            
            if (className === 'shrink') {
                this.core.addRule(className, 'flex-shrink: 1;');
                return true;
            }
            
            if (className === 'shrink-0') {
                this.core.addRule(className, 'flex-shrink: 0;');
                return true;
            }
            
            // Handle arbitrary values
            if (value.startsWith('[') && value.endsWith(']')) {
                const customValue = this.core.parseValue(value);
                this.core.addRule(className, `flex-shrink: ${customValue};`);
                return true;
            }
        }
        
        return false;
    }
}