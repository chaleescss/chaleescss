// modules/animations.js
export default class AnimationModule {
    constructor(core) {
        this.core = core;
        this.initializeKeyframes();
    }
    
    initializeKeyframes() {
        const keyframes = `
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
            
            @keyframes ping {
                75%, 100% {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            
            @keyframes pulse {
                50% { opacity: .5; }
            }
            
            @keyframes bounce {
                0%, 100% {
                    transform: translateY(-25%);
                    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
                }
                50% {
                    transform: none;
                    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
                }
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes fadeInDown {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes slideInLeft {
                from {
                    transform: translateX(-100%);
                }
                to {
                    transform: translateX(0);
                }
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                }
                to {
                    transform: translateX(0);
                }
            }
            
            @keyframes zoomIn {
                from {
                    opacity: 0;
                    transform: scale(0.3);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            @keyframes shake {
                10%, 90% { transform: translate3d(-1px, 0, 0); }
                20%, 80% { transform: translate3d(2px, 0, 0); }
                30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
                40%, 60% { transform: translate3d(4px, 0, 0); }
            }
            
            @keyframes wiggle {
                0%, 100% { transform: rotate(-3deg); }
                50% { transform: rotate(3deg); }
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
        `;
        
        const styleElement = document.createElement('style');
        styleElement.textContent = keyframes;
        document.head.appendChild(styleElement);
    }
    
    process(className) {
        // Animation utilities
        const animations = {
            'animate-none': 'animation: none;',
            'animate-spin': 'animation: spin 1s linear infinite;',
            'animate-ping': 'animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;',
            'animate-pulse': 'animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;',
            'animate-bounce': 'animation: bounce 1s infinite;',
            
            // Custom animations
            'animate-fadeIn': 'animation: fadeIn 0.5s ease-in-out;',
            'animate-fadeOut': 'animation: fadeOut 0.5s ease-in-out;',
            'animate-fadeInUp': 'animation: fadeInUp 0.5s ease-out;',
            'animate-fadeInDown': 'animation: fadeInDown 0.5s ease-out;',
            'animate-slideInLeft': 'animation: slideInLeft 0.5s ease-out;',
            'animate-slideInRight': 'animation: slideInRight 0.5s ease-out;',
            'animate-zoomIn': 'animation: zoomIn 0.5s ease-out;',
            'animate-shake': 'animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both;',
            'animate-wiggle': 'animation: wiggle 1s ease-in-out infinite;',
            'animate-float': 'animation: float 3s ease-in-out infinite;'
        };
        
        if (animations[className]) {
            this.core.addRule(className, animations[className]);
            return true;
        }
        
        // Animation delay
        if (className.startsWith('animation-delay-')) {
            const delay = className.replace('animation-delay-', '');
            if (delay.startsWith('[') && delay.endsWith(']')) {
                const value = this.core.parseValue(delay);
                this.core.addRule(className, `animation-delay: ${value};`);
                return true;
            }
            
            const delays = {
                '75': '75ms',
                '100': '100ms',
                '150': '150ms',
                '200': '200ms',
                '300': '300ms',
                '500': '500ms',
                '700': '700ms',
                '1000': '1000ms'
            };
            
            if (delays[delay]) {
                this.core.addRule(className, `animation-delay: ${delays[delay]};`);
                return true;
            }
        }
        
        // Animation duration
        if (className.startsWith('animation-duration-')) {
            const duration = className.replace('animation-duration-', '');
            if (duration.startsWith('[') && duration.endsWith(']')) {
                const value = this.core.parseValue(duration);
                this.core.addRule(className, `animation-duration: ${value};`);
                return true;
            }
        }
        
        return false;
    }
}