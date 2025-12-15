/**
 * API Service for RetailHub Preferences
 * Handles all communication with the Django backend
 */

const API_BASE = 'http://localhost:8000/api';

const ApiService = {
    /**
     * Fetch user preferences from the server
     */
    async getPreferences() {
        try {
            const response = await fetch(`${API_BASE}/preferences/`);
            if (!response.ok) throw new Error('Failed to fetch preferences');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            // Return default preferences if API fails
            return this.getDefaultPreferences();
        }
    },

    /**
     * Update user preferences
     */
    async updatePreferences(data) {
        try {
            const response = await fetch(`${API_BASE}/preferences/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                throw { status: response.status, errors: result };
            }
            
            return { success: true, data: result };
        } catch (error) {
            console.error('API Error:', error);
            return { success: false, errors: error.errors || { general: 'Failed to save preferences' } };
        }
    },

    /**
     * Change user password
     */
    async changePassword(currentPassword, newPassword, confirmPassword) {
        try {
            const response = await fetch(`${API_BASE}/change-password/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    current_password: currentPassword,
                    new_password: newPassword,
                    confirm_password: confirmPassword
                })
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                throw { status: response.status, message: result.error };
            }
            
            return { success: true, message: result.message };
        } catch (error) {
            return { success: false, message: error.message || 'Failed to change password' };
        }
    },

    /**
     * Default preferences for demo/offline mode
     */
    getDefaultPreferences() {
        return {
            id: 1,
            username: 'john_doe',
            email: 'john.doe@retailhub.com',
            display_name: 'John Doe',
            store_location: 'Downtown Store',
            email_notifications: true,
            push_notifications: true,
            low_stock_alerts: true,
            shift_reminders: true,
            sales_updates: false,
            notification_frequency: 'daily',
            color_scheme: 'light',
            font_size: 'medium',
            layout_density: 'comfortable',
            profile_visibility: 'all',
            show_online_status: true,
            data_sharing: false
        };
    }
};

// Export for use in other modules
window.ApiService = ApiService;

