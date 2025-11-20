// chaleescss/modules/reset.js
export default class ResetModule {
    constructor(core) {
        this.core = core;
        this.injectResetStyles();
    }
    
    injectResetStyles() {
        const resetStyles = `
            /* Global Reset - Box Sizing */
            *,
            *::before,
            *::after {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                -webkit-tap-highlight-color: transparent;
                -webkit-touch-callout: none;
            }
            
            /* HTML Reset */
            html {
                font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                text-rendering: optimizeLegibility;
                scroll-behavior: smooth;
                -webkit-text-size-adjust: 100%;
            }
            
            /* Body Reset */
            body {
                margin: 0;
                padding: 0;
                line-height: 1.6;
                -webkit-tap-highlight-color: transparent;
            }
            
            /* Headings Reset */
            h1, h2, h3, h4, h5, h6 {
                font-size: inherit;
                font-weight: inherit;
                margin: 0;
                padding: 0;
            }
            
            /* Text Elements Reset */
            p, span, label {
                margin: 0;
                padding: 0;
            }
            
            /* List Reset */
            ul, ol, li {
                list-style: none;
                margin: 0;
                padding: 0;
            }
            
            /* Link Reset - REMOVE ALL BLUE COLORS */
            a {
                color: inherit;
                text-decoration: none;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
            }
            
            a:focus {
                outline: none;
            }
            
            a:active,
            a:visited,
            a:link,
            a:hover {
                color: inherit;
                text-decoration: none;
            }
            
            /* Button Reset - REMOVE ALL DEFAULT STYLES */
            button {
                background: none;
                border: none;
                padding: 0;
                font: inherit;
                color: inherit;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
            }
            
            button:focus {
                outline: none;
            }
            
            button:active {
                outline: none;
            }
            
            button::-moz-focus-inner {
                border: 0;
                padding: 0;
            }
            
            /* Input & Form Elements Reset */
            input,
            textarea,
            select {
                font: inherit;
                color: inherit;
                background: none;
                border: none;
                padding: 0;
                margin: 0;
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
                -webkit-tap-highlight-color: transparent;
            }
            
            input:focus,
            textarea:focus,
            select:focus {
                outline: none;
            }
            
            input:active,
            textarea:active,
            select:active {
                outline: none;
            }
            
            /* Remove number input spinner */
            input[type="number"] {
                -moz-appearance: textfield;
            }
            
            input[type="number"]::-webkit-outer-spin-button,
            input[type="number"]::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
            }
            
            /* Remove clear button in IE */
            input::-ms-clear {
                display: none;
            }
            
            /* Remove search cancel button */
            input[type="search"]::-webkit-search-decoration,
            input[type="search"]::-webkit-search-cancel-button,
            input[type="search"]::-webkit-search-results-button,
            input[type="search"]::-webkit-search-results-decoration {
                -webkit-appearance: none;
            }
            
            /* Image Reset */
            img {
                max-width: 100%;
                height: auto;
                display: block;
                border: 0;
            }
            
            /* Table Reset */
            table {
                border-collapse: collapse;
                border-spacing: 0;
            }
            
            /* Form Field Reset */
            fieldset {
                border: none;
                padding: 0;
                margin: 0;
            }
            
            legend {
                padding: 0;
                margin: 0;
            }
            
            /* Focus States - Remove All Default */
            *:focus {
                outline: none;
            }
            
            /* Accessibility: Show focus for keyboard navigation only */
            *:focus-visible {
                outline: 2px solid currentColor;
                outline-offset: 2px;
            }
            
            /* Remove tap highlight on ALL elements */
            * {
                -webkit-tap-highlight-color: transparent;
                -webkit-touch-callout: none;
                -webkit-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
            }
            
            /* Allow text selection only where needed */
            p, span, h1, h2, h3, h4, h5, h6, 
            div[contenteditable], 
            input, textarea {
                -webkit-user-select: text;
                -moz-user-select: text;
                -ms-user-select: text;
                user-select: text;
            }
            
            /* HTML5 Semantic Elements Reset */
            article, aside, details, figcaption, figure, 
            footer, header, hgroup, main, menu, nav, section {
                display: block;
                margin: 0;
                padding: 0;
            }
            
            /* Blockquote Reset */
            blockquote {
                margin: 0;
                padding: 0;
            }
            
            /* Code & Pre Reset */
            code, pre {
                font-family: monospace;
                margin: 0;
                padding: 0;
            }
            
            /* HR Reset */
            hr {
                border: none;
                height: 1px;
                margin: 0;
            }
            
            /* Checkbox & Radio Reset */
            input[type="checkbox"],
            input[type="radio"] {
                appearance: none;
                -webkit-appearance: none;
                -moz-appearance: none;
            }
            
            /* Strong & Bold Reset */
            strong, b {
                font-weight: inherit;
            }
            
            /* Em & Italic Reset */
            em, i {
                font-style: inherit;
            }
            
            /* Abbreviation Reset */
            abbr {
                text-decoration: none;
            }
            
            /* Address Reset */
            address {
                font-style: inherit;
            }
            
            /* Div Reset */
            div {
                margin: 0;
                padding: 0;
            }
            
            /* Definition List Reset */
            dl, dt, dd {
                margin: 0;
                padding: 0;
            }
            
            /* Iframe Reset */
            iframe {
                border: 0;
            }
            
            /* SVG Reset */
            svg {
                display: block;
            }
            
            /* Dialog Reset */
            dialog {
                border: none;
                padding: 0;
            }
            
            /* Summary Reset */
            summary {
                cursor: pointer;
            }
            
            summary:focus {
                outline: none;
            }
            
            /* Mark Reset */
            mark {
                background: transparent;
                color: inherit;
            }
            
            /* Remove ALL blue highlights and outlines */
            a:link,
            a:visited,
            a:hover,
            a:active,
            a:focus,
            button:link,
            button:visited,
            button:hover,
            button:active,
            button:focus,
            input:focus,
            select:focus,
            textarea:focus,
            [contenteditable]:focus {
                outline: none !important;
                outline-width: 0 !important;
                box-shadow: none !important;
                border-color: inherit !important;
                -webkit-tap-highlight-color: transparent !important;
            }
            
            /* Prevent blue highlight on mobile devices */
            @media (hover: none) and (pointer: coarse) {
                a, button, input, select, textarea {
                    -webkit-tap-highlight-color: transparent !important;
                    -webkit-touch-callout: none !important;
                }
            }
            
            /* Remove autofill background color */
            input:-webkit-autofill,
            input:-webkit-autofill:hover,
            input:-webkit-autofill:focus,
            input:-webkit-autofill:active,
            textarea:-webkit-autofill,
            textarea:-webkit-autofill:hover,
            textarea:-webkit-autofill:focus,
            select:-webkit-autofill,
            select:-webkit-autofill:hover,
            select:-webkit-autofill:focus {
                -webkit-box-shadow: 0 0 0px 1000px transparent inset !important;
                box-shadow: 0 0 0px 1000px transparent inset !important;
                transition: background-color 5000s ease-in-out 0s;
            }
            
            /* Remove default button styles in iOS */
            button,
            input[type="button"],
            input[type="reset"],
            input[type="submit"] {
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
                border-radius: 0;
            }
            
            /* Remove default select arrow */
            select {
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
                background-image: none;
            }
            
            /* Reset textarea resize */
            textarea {
                resize: vertical;
                overflow: auto;
            }
            
            /* Remove default date input icon */
            input[type="date"]::-webkit-inner-spin-button,
            input[type="date"]::-webkit-calendar-picker-indicator {
                display: none;
                -webkit-appearance: none;
            }
            
            /* Placeholder Reset */
            ::placeholder {
                color: inherit;
                opacity: 0.5;
            }
            
            /* Selection Reset */
            ::selection {
                background-color: rgba(102, 126, 234, 0.3);
                color: inherit;
            }
            
            ::-moz-selection {
                background-color: rgba(102, 126, 234, 0.3);
                color: inherit;
            }
            
            /* Scrollbar Custom (optional - remove if not needed) */
            ::-webkit-scrollbar {
                width: 10px;
                height: 10px;
            }
            
            ::-webkit-scrollbar-track {
                background: transparent;
            }
            
            ::-webkit-scrollbar-thumb {
                background: rgba(155, 155, 155, 0.5);
                border-radius: 5px;
            }
            
            ::-webkit-scrollbar-thumb:hover {
                background: rgba(155, 155, 155, 0.7);
            }
            
            /* Firefox Scrollbar */
            * {
                scrollbar-width: thin;
                scrollbar-color: rgba(155, 155, 155, 0.5) transparent;
            }
            
            /* Remove all transitions during page load to prevent FOUC */
            .chalees-loading * {
                transition: none !important;
                animation: none !important;
            }
        `;
        
        // Inject reset styles at the beginning of head
        const resetStyleElement = document.createElement('style');
        resetStyleElement.id = 'chalees-reset';
        resetStyleElement.textContent = resetStyles;
        
        // Insert as first element in head
        const firstHeadElement = document.head.firstChild;
        if (firstHeadElement) {
            document.head.insertBefore(resetStyleElement, firstHeadElement);
        } else {
            document.head.appendChild(resetStyleElement);
        }
        
        // Add loading class to body
        document.body.classList.add('chalees-loading');
        
        // Remove loading class after DOM is ready
        if (document.readyState === 'complete') {
            setTimeout(() => {
                document.body.classList.remove('chalees-loading');
            }, 100);
        } else {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    document.body.classList.remove('chalees-loading');
                }, 100);
            });
        }
    }
    
    // Process method for compatibility with module system
    process(className) {
        // Reset module doesn't process individual classes
        return false;
    }
}