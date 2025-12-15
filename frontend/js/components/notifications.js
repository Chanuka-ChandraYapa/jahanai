/**
 * Notification Settings Component
 * Control email and push notification preferences
 */

const NotificationSettings = {
    /**
     * Build the notification settings form
     */
    getView(preferences) {
        return {
            id: 'notifications-form',
            view: 'form',
            borderless: true,
            elementsConfig: {
                labelPosition: 'left',
                labelWidth: 200
            },
            elements: [
                {
                    template: '<div class="section-title" role="heading" aria-level="2">📬 Notification Channels</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'email_notifications',
                    label: 'Email Notifications',
                    value: preferences.email_notifications ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF',
                    attributes: {
                        'aria-label': 'Toggle email notifications'
                    }
                },
                {
                    view: 'switch',
                    name: 'push_notifications',
                    label: 'Push Notifications',
                    value: preferences.push_notifications ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF',
                    attributes: {
                        'aria-label': 'Toggle push notifications'
                    }
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">🔔 Alert Types</div>',
                    height: 50,
                    borderless: true
                },
                {
                    template: '<div class="info-card"><h3>📦 Inventory Alerts</h3><p>Get notified when stock levels are low</p></div>',
                    height: 80,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'low_stock_alerts',
                    label: 'Low Stock Alerts',
                    value: preferences.low_stock_alerts ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF'
                },
                { height: 10 },
                {
                    template: '<div class="info-card"><h3>📅 Shift Management</h3><p>Reminders about your upcoming shifts</p></div>',
                    height: 80,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'shift_reminders',
                    label: 'Shift Reminders',
                    value: preferences.shift_reminders ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF'
                },
                { height: 10 },
                {
                    template: '<div class="info-card"><h3>📊 Sales Performance</h3><p>Updates on your sales targets and achievements</p></div>',
                    height: 80,
                    borderless: true
                },
                {
                    view: 'switch',
                    name: 'sales_updates',
                    label: 'Sales Target Updates',
                    value: preferences.sales_updates ? 1 : 0,
                    onLabel: 'ON',
                    offLabel: 'OFF'
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">⏰ Frequency</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'radio',
                    name: 'notification_frequency',
                    label: 'How often?',
                    value: preferences.notification_frequency || 'daily',
                    vertical: true,
                    options: [
                        { id: 'immediate', value: '⚡ Immediate - Get notified right away' },
                        { id: 'daily', value: '📅 Daily Digest - Summary once per day' },
                        { id: 'weekly', value: '📆 Weekly Summary - Once per week' }
                    ],
                    attributes: {
                        'role': 'radiogroup',
                        'aria-label': 'Notification frequency'
                    }
                },
                { height: 30 },
                {
                    cols: [
                        {},
                        {
                            view: 'button',
                            value: 'Save Notification Settings',
                            css: 'save-btn webix_primary',
                            width: 220,
                            hotkey: 'ctrl+s',
                            click: function() {
                                NotificationSettings.save();
                            }
                        }
                    ]
                }
            ]
        };
    },

    /**
     * Save notification settings
     */
    async save() {
        const form = $$('notifications-form');
        const values = form.getValues();
        
        // Convert switch values to boolean
        const data = {
            email_notifications: !!values.email_notifications,
            push_notifications: !!values.push_notifications,
            low_stock_alerts: !!values.low_stock_alerts,
            shift_reminders: !!values.shift_reminders,
            sales_updates: !!values.sales_updates,
            notification_frequency: values.notification_frequency
        };
        
        const result = await ApiService.updatePreferences(data);
        
        if (result.success) {
            webix.message({ type: 'success', text: 'Notification settings saved!' });
        } else {
            webix.message({ type: 'error', text: 'Failed to save notification settings' });
        }
    }
};

window.NotificationSettings = NotificationSettings;

