/**
 * Privacy Settings Component
 * Manage privacy preferences and data sharing
 */

const PrivacySettings = {
    /**
     * Build the privacy settings form
     */
    getView(preferences) {
        return {
            id: 'privacy-form',
            view: 'form',
            borderless: true,
            elementsConfig: {
                labelPosition: 'left',
                labelWidth: 200
            },
            elements: [
                {
                    template: '<div class="section-title" role="heading" aria-level="2">👁️ Profile Visibility</div>',
                    height: 50,
                    borderless: true
                },
                {
                    template: `
                        <div class="info-card">
                            <h3>Who can see your profile?</h3>
                            <p>Control who can view your employee profile, including your name, store, and contact info.</p>
                        </div>
                    `,
                    height: 90,
                    borderless: true
                },
                {
                    view: 'radio',
                    name: 'profile_visibility',
                    value: preferences.profile_visibility || 'all',
                    vertical: true,
                    options: [
                        { id: 'all', value: '🌍 Everyone - All employees can see your profile' },
                        { id: 'managers', value: '👔 Managers Only - Only your managers can see your profile' },
                        { id: 'private', value: '🔒 Private - Your profile is hidden from others' }
                    ],
                    attributes: {
                        'role': 'radiogroup',
                        'aria-label': 'Profile visibility options'
                    }
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">🟢 Online Status</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'show_online_status',
                    label: 'Show when I\'m online',
                    value: preferences.show_online_status ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF',
                    attributes: {
                        'aria-label': 'Toggle online status visibility'
                    }
                },
                {
                    template: '<p style="color:#666;font-size:13px;margin:5px 0 0 200px;">When enabled, others can see when you\'re active in the app.</p>',
                    height: 35,
                    borderless: true
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">📊 Data & Analytics</div>',
                    height: 50,
                    borderless: true
                },
                {
                    template: `
                        <div class="info-card" style="background: linear-gradient(135deg, #f39c12, #e74c3c);">
                            <h3>Performance Analytics</h3>
                            <p>Help improve the app by sharing anonymous usage data and performance metrics.</p>
                        </div>
                    `,
                    height: 90,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'data_sharing',
                    label: 'Share usage data',
                    value: preferences.data_sharing ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF'
                },
                {
                    template: '<p style="color:#666;font-size:13px;margin:5px 0 0 200px;">This data is anonymous and helps us improve the app experience.</p>',
                    height: 35,
                    borderless: true
                },
                { height: 30 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">📥 Your Data</div>',
                    height: 50,
                    borderless: true
                },
                {
                    cols: [
                        {
                            view: 'button',
                            value: '📥 Download My Data',
                            width: 180,
                            click: function() {
                                PrivacySettings.downloadData();
                            }
                        },
                        { width: 20 },
                        {
                            view: 'button',
                            value: '🗑️ Delete Account',
                            css: 'webix_danger',
                            width: 180,
                            click: function() {
                                PrivacySettings.confirmDeleteAccount();
                            }
                        },
                        {}
                    ]
                },
                { height: 30 },
                {
                    cols: [
                        {},
                        {
                            view: 'button',
                            value: 'Save Privacy Settings',
                            css: 'save-btn webix_primary',
                            width: 200,
                            hotkey: 'ctrl+s',
                            click: function() {
                                PrivacySettings.save();
                            }
                        }
                    ]
                }
            ]
        };
    },

    /**
     * Save privacy settings
     */
    async save() {
        const form = $$('privacy-form');
        const values = form.getValues();
        
        const data = {
            profile_visibility: values.profile_visibility,
            show_online_status: !!values.show_online_status,
            data_sharing: !!values.data_sharing
        };
        
        const result = await ApiService.updatePreferences(data);
        
        if (result.success) {
            webix.message({ type: 'success', text: 'Privacy settings saved!' });
        } else {
            webix.message({ type: 'error', text: 'Failed to save privacy settings' });
        }
    },

    /**
     * Download user data
     */
    downloadData() {
        webix.message({ type: 'info', text: 'Preparing your data download...' });
        
        // Simulate download - in real app, would call API
        setTimeout(() => {
            const data = JSON.stringify(ApiService.getDefaultPreferences(), null, 2);
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'my-retailhub-data.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            webix.message({ type: 'success', text: 'Data download started!' });
        }, 1000);
    },

    /**
     * Confirm account deletion
     */
    confirmDeleteAccount() {
        webix.confirm({
            title: 'Delete Account',
            text: 'Are you sure you want to delete your account? This action cannot be undone.',
            type: 'confirm-error',
            ok: 'Yes, Delete',
            cancel: 'Cancel'
        }).then(() => {
            webix.message({ type: 'error', text: 'Account deletion would happen here (demo only)' });
        });
    }
};

window.PrivacySettings = PrivacySettings;

