// modules/interactivity.js
export default class InteractivityModule {
    constructor(core) {
        this.core = core;
    }
    
    process(className) {
        // Cursor
        const cursors = {
            'cursor-auto': 'cursor: auto;',
            'cursor-default': 'cursor: default;',
            'cursor-pointer': 'cursor: pointer;',
            'cursor-wait': 'cursor: wait;',
            'cursor-text': 'cursor: text;',
            'cursor-move': 'cursor: move;',
            'cursor-help': 'cursor: help;',
            'cursor-not-allowed': 'cursor: not-allowed;',
            'cursor-none': 'cursor: none;',
            'cursor-context-menu': 'cursor: context-menu;',
            'cursor-progress': 'cursor: progress;',
            'cursor-cell': 'cursor: cell;',
            'cursor-crosshair': 'cursor: crosshair;',
            'cursor-vertical-text': 'cursor: vertical-text;',
            'cursor-alias': 'cursor: alias;',
            'cursor-copy': 'cursor: copy;',
            'cursor-no-drop': 'cursor: no-drop;',
            'cursor-grab': 'cursor: grab;',
            'cursor-grabbing': 'cursor: grabbing;',
            'cursor-all-scroll': 'cursor: all-scroll;',
            'cursor-col-resize': 'cursor: col-resize;',
            'cursor-row-resize': 'cursor: row-resize;',
            'cursor-n-resize': 'cursor: n-resize;',
            'cursor-e-resize': 'cursor: e-resize;',
            'cursor-s-resize': 'cursor: s-resize;',
            'cursor-w-resize': 'cursor: w-resize;',
            'cursor-ne-resize': 'cursor: ne-resize;',
            'cursor-nw-resize': 'cursor: nw-resize;',
            'cursor-se-resize': 'cursor: se-resize;',
            'cursor-sw-resize': 'cursor: sw-resize;',
            'cursor-ew-resize': 'cursor: ew-resize;',
            'cursor-ns-resize': 'cursor: ns-resize;',
            'cursor-nesw-resize': 'cursor: nesw-resize;',
            'cursor-nwse-resize': 'cursor: nwse-resize;',
            'cursor-zoom-in': 'cursor: zoom-in;',
            'cursor-zoom-out': 'cursor: zoom-out;'
        };
        
        if (cursors[className]) {
            this.core.addRule(className, cursors[className]);
            return true;
        }
        
        // User Select
        const userSelects = {
            'select-none': 'user-select: none;',
            'select-text': 'user-select: text;',
            'select-all': 'user-select: all;',
            'select-auto': 'user-select: auto;'
        };
        
        if (userSelects[className]) {
            this.core.addRule(className, userSelects[className]);
            return true;
        }
        
        // Pointer Events
        const pointerEvents = {
            'pointer-events-none': 'pointer-events: none;',
            'pointer-events-auto': 'pointer-events: auto;'
        };
        
        if (pointerEvents[className]) {
            this.core.addRule(className, pointerEvents[className]);
            return true;
        }
        
        // Resize
        const resizes = {
            'resize-none': 'resize: none;',
            'resize-y': 'resize: vertical;',
            'resize-x': 'resize: horizontal;',
            'resize': 'resize: both;'
        };
        
        if (resizes[className]) {
            this.core.addRule(className, resizes[className]);
            return true;
        }
        
        // Scroll behavior
        const scrolls = {
            'scroll-auto': 'scroll-behavior: auto;',
            'scroll-smooth': 'scroll-behavior: smooth;'
        };
        
        if (scrolls[className]) {
            this.core.addRule(className, scrolls[className]);
            return true;
        }
        
        // Will-change
        const willChanges = {
            'will-change-auto': 'will-change: auto;',
            'will-change-scroll': 'will-change: scroll-position;',
            'will-change-contents': 'will-change: contents;',
            'will-change-transform': 'will-change: transform;',
            'will-change-opacity': 'will-change: opacity;'
        };
        
        if (willChanges[className]) {
            this.core.addRule(className, willChanges[className]);
            return true;
        }
        
        // Touch Action
        const touchActions = {
            'touch-auto': 'touch-action: auto;',
            'touch-none': 'touch-action: none;',
            'touch-pan-x': 'touch-action: pan-x;',
            'touch-pan-left': 'touch-action: pan-left;',
            'touch-pan-right': 'touch-action: pan-right;',
            'touch-pan-y': 'touch-action: pan-y;',
            'touch-pan-up': 'touch-action: pan-up;',
            'touch-pan-down': 'touch-action: pan-down;',
            'touch-pinch-zoom': 'touch-action: pinch-zoom;',
            'touch-manipulation': 'touch-action: manipulation;'
        };
        
        if (touchActions[className]) {
            this.core.addRule(className, touchActions[className]);
            return true;
        }
        
        // Caret Color
        if (className.startsWith('caret-')) {
            const color = this.extractColor(className.replace('caret-', ''));
            if (color) {
                this.core.addRule(className, `caret-color: ${color};`);
                return true;
            }
        }
        
        // Accent Color
        if (className.startsWith('accent-')) {
            const color = this.extractColor(className.replace('accent-', ''));
            if (color) {
                this.core.addRule(className, `accent-color: ${color};`);
                return true;
            }
        }
        
        return false;
    }
    
    extractColor(value) {
        // Similar to BackgroundModule color extraction
        if (value.startsWith('[') && value.endsWith(']')) {
            return this.core.parseValue(value);
        }
        
        // Handle basic colors
        if (value === 'transparent') return 'transparent';
        if (value === 'current') return 'currentColor';
        
        return null;
    }
}