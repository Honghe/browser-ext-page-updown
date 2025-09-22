// Page Up/Down Floating Buttons Extension
(function() {
    'use strict';
    
    // Prevent multiple instances
    if (window.pageUpDownExtensionLoaded) {
        return;
    }
    window.pageUpDownExtensionLoaded = true;
    
    // Configuration
    const config = {
        scrollAmount: window.innerHeight * 0.8, // 80% of viewport height
        animationDuration: 300,
        buttonSize: 50,
        buttonSpacing: 10,
        rightOffset: 20,
        bottomOffset: 80
    };
    
    // Create floating button container
    function createButtonContainer() {
        const container = document.createElement('div');
        container.id = 'page-updown-container';
        container.className = 'page-updown-container';
        
        // Create page up button
        const upButton = createButton('up', '↑', () => scrollPage('up'));
        
        // Create page down button  
        const downButton = createButton('down', '↓', () => scrollPage('down'));
        
        container.appendChild(upButton);
        container.appendChild(downButton);
        
        return container;
    }
    
    // Create individual button
    function createButton(direction, text, clickHandler) {
        const button = document.createElement('button');
        button.id = `page-${direction}-btn`;
        button.className = `page-updown-btn page-${direction}-btn`;
        button.innerHTML = text;
        button.title = direction === 'up' ? 'Page Up (Alt + ↑)' : 'Page Down (Alt + ↓)';
        button.setAttribute('aria-label', `Scroll page ${direction}`);
        
        // Add click handler with visual feedback
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Visual feedback
            button.style.transform = 'scale(0.9)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);
            
            clickHandler();
        });
        
        // Prevent drag
        button.addEventListener('dragstart', (e) => e.preventDefault());
        
        return button;
    }
    
    // Smooth scroll function
    function scrollPage(direction) {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        const targetScroll = direction === 'up' 
            ? Math.max(0, currentScroll - config.scrollAmount)
            : Math.min(document.documentElement.scrollHeight - window.innerHeight, currentScroll + config.scrollAmount);
        
        // Smooth scroll
        window.scrollTo({
            top: targetScroll,
            behavior: 'auto'
        });
    }
    
    // Handle keyboard shortcuts
    function handleKeydown(e) {
        if (e.altKey && !e.ctrlKey && !e.shiftKey && !e.metaKey) {
            switch(e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    scrollPage('up');
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    scrollPage('down');
                    break;
            }
        }
    }
    
    // Show/hide buttons based on scroll position
    function updateButtonVisibility() {
        const container = document.getElementById('page-updown-container');
        if (!container) return;
        
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        
        const upBtn = container.querySelector('.page-up-btn');
        const downBtn = container.querySelector('.page-down-btn');
        
        // Show/hide up button
        if (currentScroll <= 50) {
            upBtn.style.opacity = '0.3';
            upBtn.style.pointerEvents = 'none';
        } else {
            upBtn.style.opacity = '1';
            upBtn.style.pointerEvents = 'auto';
        }
        
        // Show/hide down button
        if (currentScroll >= maxScroll - 50) {
            downBtn.style.opacity = '0.3';
            downBtn.style.pointerEvents = 'none';
        } else {
            downBtn.style.opacity = '1';
            downBtn.style.pointerEvents = 'auto';
        }
    }
    
    // Handle page visibility and focus
    function handleVisibilityChange() {
        const container = document.getElementById('page-updown-container');
        if (!container) return;
        
        if (document.hidden) {
            container.style.display = 'none';
        } else {
            container.style.display = 'flex';
        }
    }
    
    // Initialize the extension
    function init() {
        // Skip if page is too short
        if (document.documentElement.scrollHeight <= window.innerHeight + 100) {
            return;
        }
        
        // Skip on certain domains or pages
        if (window.location.hostname.includes('extension') || 
            window.location.protocol === 'moz-extension:') {
            return;
        }
        
        // Create and inject buttons
        const container = createButtonContainer();
        document.body.appendChild(container);
        
        // Add event listeners
        document.addEventListener('keydown', handleKeydown);
        window.addEventListener('scroll', updateButtonVisibility, { passive: true });
        window.addEventListener('resize', updateButtonVisibility, { passive: true });
        document.addEventListener('visibilitychange', handleVisibilityChange);
        
        // Initial visibility update
        setTimeout(updateButtonVisibility, 100);
        
        // Handle dynamic content changes
        const observer = new MutationObserver(() => {
            updateButtonVisibility();
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        console.log('Page Up/Down buttons loaded');
    }
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();