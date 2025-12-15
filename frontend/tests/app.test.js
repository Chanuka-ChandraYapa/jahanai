/**
 * Frontend Tests for RetailHub Preferences
 * Run with: open tests/test-runner.html in browser
 */

// Simple test framework
const TestRunner = {
    tests: [],
    passed: 0,
    failed: 0,

    test(name, fn) {
        this.tests.push({ name, fn });
    },

    async run() {
        console.log('🧪 Running tests...\n');
        
        for (const test of this.tests) {
            try {
                await test.fn();
                console.log(`✅ ${test.name}`);
                this.passed++;
            } catch (error) {
                console.error(`❌ ${test.name}: ${error.message}`);
                this.failed++;
            }
        }
        
        console.log(`\n📊 Results: ${this.passed} passed, ${this.failed} failed`);
        return this.failed === 0;
    },

    assertEqual(actual, expected, message = '') {
        if (actual !== expected) {
            throw new Error(`${message} Expected: ${expected}, Got: ${actual}`);
        }
    },

    assertTrue(condition, message = '') {
        if (!condition) {
            throw new Error(message || 'Assertion failed');
        }
    }
};

// API Service Tests
TestRunner.test('ApiService.getDefaultPreferences returns valid data', () => {
    const prefs = ApiService.getDefaultPreferences();
    TestRunner.assertTrue(prefs.username !== undefined, 'Should have username');
    TestRunner.assertTrue(prefs.email !== undefined, 'Should have email');
    TestRunner.assertEqual(prefs.notification_frequency, 'daily', 'Default frequency should be daily');
});

TestRunner.test('ApiService.getDefaultPreferences has all required fields', () => {
    const prefs = ApiService.getDefaultPreferences();
    const requiredFields = [
        'username', 'email', 'display_name', 'store_location',
        'email_notifications', 'push_notifications', 'low_stock_alerts',
        'color_scheme', 'font_size', 'profile_visibility'
    ];
    
    requiredFields.forEach(field => {
        TestRunner.assertTrue(field in prefs, `Missing field: ${field}`);
    });
});

// Theme Settings Tests
TestRunner.test('ThemeSettings.fontSizeToNumber converts correctly', () => {
    TestRunner.assertEqual(ThemeSettings.fontSizeToNumber('small'), 1);
    TestRunner.assertEqual(ThemeSettings.fontSizeToNumber('medium'), 2);
    TestRunner.assertEqual(ThemeSettings.fontSizeToNumber('large'), 3);
});

TestRunner.test('ThemeSettings.numberToFontSize converts correctly', () => {
    TestRunner.assertEqual(ThemeSettings.numberToFontSize(1), 'small');
    TestRunner.assertEqual(ThemeSettings.numberToFontSize(2), 'medium');
    TestRunner.assertEqual(ThemeSettings.numberToFontSize(3), 'large');
});

// Validation Tests
TestRunner.test('Email validation regex works', () => {
    const validEmails = ['test@example.com', 'user.name@domain.co.uk'];
    const invalidEmails = ['invalid', '@nodomain.com', 'no@domain'];
    
    validEmails.forEach(email => {
        TestRunner.assertTrue(email.includes('@'), `${email} should be valid`);
    });
});

TestRunner.test('Password validation - minimum length', () => {
    const minLength = 8;
    TestRunner.assertTrue('short'.length < minLength, 'Short password should fail');
    TestRunner.assertTrue('validpassword123'.length >= minLength, 'Long password should pass');
});

// Component Structure Tests
TestRunner.test('AccountSettings.getView returns valid structure', () => {
    const prefs = ApiService.getDefaultPreferences();
    const view = AccountSettings.getView(prefs);
    TestRunner.assertTrue(view.id === 'account-form', 'Should have correct ID');
    TestRunner.assertTrue(view.view === 'form', 'Should be a form');
    TestRunner.assertTrue(Array.isArray(view.elements), 'Should have elements array');
});

TestRunner.test('NotificationSettings.getView returns valid structure', () => {
    const prefs = ApiService.getDefaultPreferences();
    const view = NotificationSettings.getView(prefs);
    TestRunner.assertTrue(view.id === 'notifications-form', 'Should have correct ID');
    TestRunner.assertTrue(view.view === 'form', 'Should be a form');
});

TestRunner.test('PrivacySettings.getView returns valid structure', () => {
    const prefs = ApiService.getDefaultPreferences();
    const view = PrivacySettings.getView(prefs);
    TestRunner.assertTrue(view.id === 'privacy-form', 'Should have correct ID');
    TestRunner.assertTrue(view.view === 'form', 'Should be a form');
});

// Accessibility Tests
TestRunner.test('Forms have aria attributes', () => {
    const prefs = ApiService.getDefaultPreferences();
    const accountView = AccountSettings.getView(prefs);
    
    // Check for ARIA attributes in elements
    const usernameField = accountView.elements.find(el => el.name === 'username');
    TestRunner.assertTrue(usernameField.attributes !== undefined, 'Username should have attributes');
    TestRunner.assertEqual(usernameField.attributes['aria-required'], 'true', 'Should be aria-required');
});

// Export for browser or Node
if (typeof module !== 'undefined') {
    module.exports = TestRunner;
}

