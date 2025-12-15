/**
 * Account Settings Component
 * Manages user account details like username, email, and password
 */

const AccountSettings = {
    /**
     * Build the account settings form
     */
    getView(preferences) {
        return {
            id: 'account-form',
            view: 'form',
            borderless: true,
            elementsConfig: {
                labelPosition: 'top',
                labelWidth: 140
            },
            elements: [
                {
                    template: '<div class="section-title" role="heading" aria-level="2">👤 Account Information</div>',
                    height: 50,
                    borderless: true
                },
                {
                    view: 'text',
                    name: 'username',
                    label: 'Username',
                    value: preferences.username || '',
                    placeholder: 'Enter username',
                    required: true,
                    invalidMessage: 'Username must be at least 3 characters',
                    attributes: {
                        'aria-required': 'true',
                        'aria-describedby': 'username-help'
                    },
                    on: {
                        onTimedKeyPress: function() {
                            this.validate();
                        }
                    }
                },
                {
                    view: 'text',
                    name: 'display_name',
                    label: 'Display Name',
                    value: preferences.display_name || '',
                    placeholder: 'Enter your display name',
                    required: true,
                    invalidMessage: 'Display name is required'
                },
                {
                    view: 'text',
                    name: 'email',
                    label: 'Email Address',
                    value: preferences.email || '',
                    placeholder: 'Enter email address',
                    required: true,
                    invalidMessage: 'Please enter a valid email address',
                    attributes: {
                        type: 'email',
                        'aria-required': 'true'
                    }
                },
                {
                    view: 'richselect',
                    name: 'store_location',
                    label: 'Store Location',
                    value: preferences.store_location || 'Downtown Store',
                    options: [
                        { id: 'Downtown Store', value: 'Downtown Store' },
                        { id: 'Mall Branch', value: 'Mall Branch' },
                        { id: 'Airport Outlet', value: 'Airport Outlet' },
                        { id: 'Suburban Center', value: 'Suburban Center' }
                    ]
                },
                { height: 20 },
                {
                    template: '<div class="section-title" role="heading" aria-level="2">🔐 Password</div>',
                    height: 50,
                    borderless: true
                },
                {
                    cols: [
                        {
                            view: 'button',
                            id: 'change-password-btn',
                            value: 'Change Password',
                            css: 'webix_primary',
                            width: 180,
                            click: function() {
                                AccountSettings.showPasswordModal();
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
                            value: 'Save Account Settings',
                            css: 'save-btn webix_primary',
                            width: 200,
                            hotkey: 'ctrl+s',
                            click: function() {
                                AccountSettings.save();
                            }
                        }
                    ]
                }
            ],
            rules: {
                username: function(value) {
                    return value && value.length >= 3;
                },
                display_name: webix.rules.isNotEmpty,
                email: webix.rules.isEmail
            }
        };
    },

    /**
     * Show password change modal
     */
    showPasswordModal() {
        webix.ui({
            view: 'window',
            id: 'password-modal',
            head: 'Change Password',
            modal: true,
            position: 'center',
            width: 400,
            body: {
                view: 'form',
                id: 'password-form',
                elementsConfig: {
                    labelPosition: 'top'
                },
                elements: [
                    {
                        view: 'text',
                        type: 'password',
                        name: 'current_password',
                        label: 'Current Password',
                        required: true,
                        invalidMessage: 'Current password is required'
                    },
                    {
                        view: 'text',
                        type: 'password',
                        name: 'new_password',
                        label: 'New Password',
                        required: true,
                        invalidMessage: 'Password must be at least 8 characters'
                    },
                    {
                        view: 'text',
                        type: 'password',
                        name: 'confirm_password',
                        label: 'Confirm New Password',
                        required: true,
                        invalidMessage: 'Passwords must match'
                    },
                    { height: 15 },
                    {
                        cols: [
                            {
                                view: 'button',
                                value: 'Cancel',
                                css: 'cancel-btn',
                                click: function() {
                                    $$('password-modal').close();
                                }
                            },
                            {
                                view: 'button',
                                value: 'Update Password',
                                css: 'save-btn webix_primary',
                                click: async function() {
                                    const form = $$('password-form');
                                    if (form.validate()) {
                                        const values = form.getValues();
                                        const result = await ApiService.changePassword(
                                            values.current_password,
                                            values.new_password,
                                            values.confirm_password
                                        );
                                        
                                        if (result.success) {
                                            webix.message({ type: 'success', text: result.message });
                                            $$('password-modal').close();
                                        } else {
                                            webix.message({ type: 'error', text: result.message });
                                        }
                                    }
                                }
                            }
                        ]
                    }
                ],
                rules: {
                    current_password: webix.rules.isNotEmpty,
                    new_password: function(value) {
                        return value && value.length >= 8;
                    },
                    confirm_password: function(value) {
                        const newPass = $$('password-form').getValues().new_password;
                        return value === newPass;
                    }
                }
            }
        }).show();
    },

    /**
     * Save account settings
     */
    async save() {
        const form = $$('account-form');
        if (form.validate()) {
            const values = form.getValues();
            const result = await ApiService.updatePreferences(values);
            
            if (result.success) {
                webix.message({ type: 'success', text: 'Account settings saved successfully!' });
            } else {
                const errorMsg = Object.values(result.errors).flat().join(', ');
                webix.message({ type: 'error', text: errorMsg || 'Failed to save settings' });
            }
        } else {
            webix.message({ type: 'error', text: 'Please fix the validation errors' });
        }
    }
};

window.AccountSettings = AccountSettings;

