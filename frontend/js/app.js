/**
 * RetailHub Employee Preferences
 * Main Application Entry Point
 */

// Store current preferences globally
let currentPreferences = {};

/**
 * Initialize the application
 */
async function initApp() {
    // Load preferences from API
    currentPreferences = await ApiService.getPreferences();
    
    // Build the main UI
    webix.ui({
        id: 'mainApp',
        rows: [
            // Header
            getHeader(),
            // Main Content
            {
                cols: [
                    // Sidebar Navigation
                    getSidebar(),
                    // Content Area
                    getContentArea()
                ]
            }
        ]
    });

    // Setup keyboard navigation
    setupKeyboardNav();
    
    // Setup responsive behavior
    setupResponsive();
    
    // Show initial category
    showCategory('account');
}

/**
 * Header Component
 */
function getHeader() {
    return {
        view: 'toolbar',
        css: 'app-header',
        height: 60,
        cols: [
            {
                template: '<h1><span class="logo">🛒</span> <span>RetailHub Preferences</span></h1>',
                borderless: true,
                width: 280
            },
            {},
            {
                template: '<div class="user-badge" role="status" aria-live="polite">👤 ' + (currentPreferences.display_name || 'Employee') + '</div>',
                borderless: true,
                width: 200
            }
        ]
    };
}

/**
 * Sidebar Navigation
 */
function getSidebar() {
    return {
        id: 'sidebar',
        view: 'list',
        width: 220,
        css: 'category-sidebar',
        select: true,
        scroll: false,
        data: [
            { id: 'account', value: '👤 Account Settings', icon: 'user' },
            { id: 'notifications', value: '🔔 Notifications', icon: 'bell' },
            { id: 'theme', value: '🎨 Theme', icon: 'paint-brush' },
            { id: 'privacy', value: '🔒 Privacy', icon: 'lock' }
        ],
        template: function(obj) {
            return '<div class="category-item" role="menuitem" tabindex="0">' + obj.value + '</div>';
        },
        on: {
            onAfterSelect: function(id) {
                showCategory(id);
            }
        },
        ready: function() {
            this.select('account');
        }
    };
}

/**
 * Main Content Area
 */
function getContentArea() {
    return {
        id: 'content-area',
        view: 'scrollview',
        scroll: 'y',
        body: {
            id: 'content-body',
            rows: [
                {
                    template: '<div style="padding: 20px;">Loading...</div>',
                    borderless: true
                }
            ]
        }
    };
}

/**
 * Show a specific category
 */
function showCategory(category) {
    const container = $$('content-body');
    
    // Clear existing content
    const kids = container.getChildViews();
    kids.forEach(kid => container.removeView(kid));
    
    // Get the appropriate view
    let view;
    switch(category) {
        case 'account':
            view = AccountSettings.getView(currentPreferences);
            break;
        case 'notifications':
            view = NotificationSettings.getView(currentPreferences);
            break;
        case 'theme':
            view = ThemeSettings.getView(currentPreferences);
            break;
        case 'privacy':
            view = PrivacySettings.getView(currentPreferences);
            break;
        default:
            view = { template: 'Unknown category' };
    }
    
    // Wrap in a styled container
    container.addView({
        css: 'preference-section',
        padding: 20,
        rows: [view]
    });
    
    // Announce to screen readers
    announceToScreenReader('Showing ' + category + ' settings');
}

/**
 * Setup keyboard navigation
 */
function setupKeyboardNav() {
    document.addEventListener('keydown', function(e) {
        // Ctrl+S to save current form
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveCurrentForm();
        }
        
        // Tab navigation for sidebar
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            const sidebar = $$('sidebar');
            if (document.activeElement.closest('.category-sidebar')) {
                e.preventDefault();
                const items = ['account', 'notifications', 'theme', 'privacy'];
                const current = sidebar.getSelectedId();
                const idx = items.indexOf(current);
                const next = e.key === 'ArrowDown' 
                    ? items[(idx + 1) % items.length]
                    : items[(idx - 1 + items.length) % items.length];
                sidebar.select(next);
            }
        }
    });
}

/**
 * Save the currently visible form
 */
function saveCurrentForm() {
    const sidebar = $$('sidebar');
    const current = sidebar.getSelectedId();
    
    switch(current) {
        case 'account':
            AccountSettings.save();
            break;
        case 'notifications':
            NotificationSettings.save();
            break;
        case 'theme':
            ThemeSettings.save();
            break;
        case 'privacy':
            PrivacySettings.save();
            break;
    }
}

/**
 * Setup responsive behavior
 */
function setupResponsive() {
    function handleResize() {
        const sidebar = $$('sidebar');
        const width = window.innerWidth;
        
        if (width < 768) {
            // Mobile: collapse sidebar
            sidebar.define('width', 60);
            sidebar.define('template', function(obj) {
                const icons = { account: '👤', notifications: '🔔', theme: '🎨', privacy: '🔒' };
                return '<div class="category-item" style="text-align:center;font-size:1.5rem;" title="' + obj.value + '">' + icons[obj.id] + '</div>';
            });
        } else {
            // Desktop: full sidebar
            sidebar.define('width', 220);
            sidebar.define('template', function(obj) {
                return '<div class="category-item" role="menuitem" tabindex="0">' + obj.value + '</div>';
            });
        }
        sidebar.refresh();
    }
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check
}

/**
 * Announce message to screen readers
 */
function announceToScreenReader(message) {
    let announcer = document.getElementById('sr-announcer');
    if (!announcer) {
        announcer = document.createElement('div');
        announcer.id = 'sr-announcer';
        announcer.setAttribute('role', 'status');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden;';
        document.body.appendChild(announcer);
    }
    announcer.textContent = message;
}

// Initialize when DOM is ready
webix.ready(initApp);

