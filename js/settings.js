/**
 * Settings page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
});

/**
 * Load saved settings from localStorage
 */
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('cybershieldSettings') || '{}');
    
    document.getElementById('firewallToggle').checked = settings.firewall !== false;
    document.getElementById('backupToggle').checked = settings.backup !== false;
    document.getElementById('twoFactorToggle').checked = settings.twoFA === true;
    document.getElementById('threatDetectionToggle').checked = settings.threatDetection !== false;
    document.getElementById('emailNotificationsToggle').checked = settings.emailNotifications !== false;
}

/**
 * Handle toggle switch changes
 */
function handleToggle(setting, value) {
    const settings = JSON.parse(localStorage.getItem('cybershieldSettings') || '{}');
    
    // Map setting names
    const settingMap = {
        'firewall': 'firewall',
        'backup': 'backup',
        '2fa': 'twoFA',
        'threatDetection': 'threatDetection',
        'emailNotifications': 'emailNotifications'
    };
    
    settings[settingMap[setting]] = value;
    localStorage.setItem('cybershieldSettings', JSON.stringify(settings));
    
    // Show notification
    const status = value ? 'enabled' : 'disabled';
    showNotification(`${setting.charAt(0).toUpperCase() + setting.slice(1)} ${status}`, 'success', 2000);
}

/**
 * Save all settings
 */
function saveSettings() {
    const settings = {
        firewall: document.getElementById('firewallToggle').checked,
        backup: document.getElementById('backupToggle').checked,
        twoFA: document.getElementById('twoFactorToggle').checked,
        threatDetection: document.getElementById('threatDetectionToggle').checked,
        emailNotifications: document.getElementById('emailNotificationsToggle').checked
    };
    
    localStorage.setItem('cybershieldSettings', JSON.stringify(settings));
    showNotification('Settings saved successfully!', 'success');
}

