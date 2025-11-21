/**
 * Dashboard-specific JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    loadRecentAlerts();
    animateKPICards();
});

/**
 * Load and display recent alerts
 */
function loadRecentAlerts() {
    const alerts = [
        {
            time: new Date(Date.now() - 5 * 60000),
            type: 'SQL Injection',
            severity: 'high',
            source: '192.168.1.105',
            status: 'Blocked'
        },
        {
            time: new Date(Date.now() - 15 * 60000),
            type: 'Brute Force',
            severity: 'high',
            source: '203.0.113.42',
            status: 'Blocked'
        },
        {
            time: new Date(Date.now() - 30 * 60000),
            type: 'Unauthorized Access',
            severity: 'medium',
            source: '198.51.100.23',
            status: 'Blocked'
        },
        {
            time: new Date(Date.now() - 45 * 60000),
            type: 'Suspicious Login',
            severity: 'medium',
            source: '192.168.1.89',
            status: 'Investigated'
        },
        {
            time: new Date(Date.now() - 60 * 60000),
            type: 'XSS Attempt',
            severity: 'low',
            source: '203.0.113.15',
            status: 'Blocked'
        }
    ];
    
    const tableBody = document.getElementById('alertsTable');
    if (!tableBody) return;
    
    tableBody.innerHTML = alerts.map(alert => {
        const severityClass = alert.severity === 'high' ? 'high' : alert.severity === 'medium' ? 'medium' : 'low';
        const statusColor = alert.status === 'Blocked' ? 'text-red-400' : 'text-yellow-400';
        
        return `
            <tr class="hover:bg-gray-800/50 transition-colors">
                <td class="py-4 px-4">${formatRelativeTime(alert.time)}</td>
                <td class="py-4 px-4 font-medium">${alert.type}</td>
                <td class="py-4 px-4">
                    <span class="threat-badge ${severityClass}">${alert.severity}</span>
                </td>
                <td class="py-4 px-4 text-gray-400 font-mono text-sm">${alert.source}</td>
                <td class="py-4 px-4">
                    <span class="${statusColor} font-medium">${alert.status}</span>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Animate KPI cards on load
 */
function animateKPICards() {
    const cards = document.querySelectorAll('.kpi-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

