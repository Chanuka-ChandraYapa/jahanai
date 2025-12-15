/**
 * Theme Settings Component
 * Customize application appearance
 */

const ThemeSettings = {
    /**
     * Build the theme settings form
     */
    getView(preferences) {
        return {
            id: 'theme-form',
            view: 'form',
            borderless: true,
            elementsConfig: {
                labelPosition: 'top'
            },
            elements: [
                {
                    template: '<div class="section-title" role="heading" aria-level="2">🎨 Color Scheme</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'radio',
                    name: 'color_scheme',
                    label: 'Choose your theme',
                    value: preferences.color_scheme || 'light',
                    vertical: true,
                    options: [
                        { id: 'light', value: '☀️ Light - Clean and bright' },
                        { id: 'dark', value: '🌙 Dark - Easy on the eyes' },
                        { id: 'retail', value: '🛒 Retail Blue - Brand colors' }
                    ],
                    on: {
                        onChange: function(newValue) {
                            ThemeSettings.previewTheme(newValue);
                        }
                    }
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">🔤 Typography</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'slider',
                    name: 'font_size_slider',
                    label: 'Font Size',
                    value: ThemeSettings.fontSizeToNumber(preferences.font_size),
                    min: 1,
                    max: 3,
                    step: 1,
                    title: function(value) {
                        const labels = { 1: 'Small', 2: 'Medium', 3: 'Large' };
                        return labels[value];
                    },
                    on: {
                        onChange: function(newValue) {
                            ThemeSettings.previewFontSize(newValue);
                        }
                    }
                },
                {
                    template: '<div style="display:flex;justify-content:space-between;padding:0 10px;color:#666;font-size:12px;"><span>Small</span><span>Medium</span><span>Large</span></div>',
                    height: 25,
                    borderless: true
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">📐 Layout</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'segmented',
                    name: 'layout_density',
                    label: 'Layout Density',
                    value: preferences.layout_density || 'comfortable',
                    options: [
                        { id: 'compact', value: 'Compact' },
                        { id: 'comfortable', value: 'Comfortable' }
                    ]
                },
                { height: 30 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">👁️ Preview</div>',
                    height: 50,
                    borderless: true
                },
                {
                    id: 'theme-preview',
                    template: function() {
                        return `
                            <div id="preview-box" style="padding:20px;border-radius:8px;border:1px solid #ddd;background:#fff;">
                                <h3 style="margin:0 0 10px 0;">Preview Area</h3>
                                <p style="margin:0 0 10px 0;">This is how your content will look with the current settings.</p>
                                <button style="padding:8px 16px;border-radius:4px;border:none;background:#1a5f7a;color:white;cursor:pointer;">Sample Button</button>
                            </div>
                        `;
                    },
                    height: 140,
                    borderless: true
                },
                { height: 30 },
                {
                    cols: [
                        {
                            view: 'button',
                            value: 'Reset to Default',
                            css: 'cancel-btn',
                            width: 150,
                            click: function() {
                                ThemeSettings.resetToDefault();
                            }
                        },
                        {},
                        {
                            view: 'button',
                            value: 'Save Theme Settings',
                            css: 'save-btn webix_primary',
                            width: 200,
                            hotkey: 'ctrl+s',
                            click: function() {
                                ThemeSettings.save();
                            }
                        }
                    ]
                }
            ]
        };
    },

    /**
     * Convert font size string to slider number
     */
    fontSizeToNumber(size) {
        const map = { 'small': 1, 'medium': 2, 'large': 3 };
        return map[size] || 2;
    },

    /**
     * Convert slider number to font size string
     */
    numberToFontSize(num) {
        const map = { 1: 'small', 2: 'medium', 3: 'large' };
        return map[num] || 'medium';
    },

    /**
     * Preview theme changes
     */
    previewTheme(scheme) {
        const preview = document.getElementById('preview-box');
        if (!preview) return;
        
        const themes = {
            light: { bg: '#ffffff', text: '#2c3e50', btnBg: '#1a5f7a' },
            dark: { bg: '#1e1e1e', text: '#ecf0f1', btnBg: '#57c5b6' },
            retail: { bg: '#e8f4f8', text: '#134b5f', btnBg: '#1a5f7a' }
        };
        
        const theme = themes[scheme];
        if (theme) {
            preview.style.background = theme.bg;
            preview.style.color = theme.text;
            const btn = preview.querySelector('button');
            if (btn) btn.style.background = theme.btnBg;
        }
    },

    /**
     * Preview font size changes
     */
    previewFontSize(value) {
        const preview = document.getElementById('preview-box');
        if (!preview) return;
        
        const sizes = { 1: '12px', 2: '14px', 3: '16px' };
        preview.style.fontSize = sizes[value];
    },

    /**
     * Reset to default theme settings
     */
    resetToDefault() {
        const form = $$('theme-form');
        form.setValues({
            color_scheme: 'light',
            font_size_slider: 2,
            layout_density: 'comfortable'
        });
        this.previewTheme('light');
        this.previewFontSize(2);
        webix.message({ type: 'info', text: 'Theme reset to defaults' });
    },

    /**
     * Save theme settings
     */
    async save() {
        const form = $$('theme-form');
        const values = form.getValues();
        
        const data = {
            color_scheme: values.color_scheme,
            font_size: this.numberToFontSize(values.font_size_slider),
            layout_density: values.layout_density
        };
        
        const result = await ApiService.updatePreferences(data);
        
        if (result.success) {
            webix.message({ type: 'success', text: 'Theme settings saved!' });
            // Apply theme to the whole app
            this.applyTheme(data.color_scheme);
        } else {
            webix.message({ type: 'error', text: 'Failed to save theme settings' });
        }
    },

    /**
     * Apply theme to the entire application
     */
    applyTheme(scheme) {
        document.body.className = `theme-${scheme}`;
    }
};

window.ThemeSettings = ThemeSettings;

