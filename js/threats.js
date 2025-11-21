/**
 * Threats page JavaScript
 */

let allThreats = [];
let filteredThreats = [];

document.addEventListener('DOMContentLoaded', () => {
    loadThreats();
});

/**
 * Load threats from JSON data
 */
async function loadThreats() {
    try {
        const response = await fetch('data/threats.json');
        allThreats = await response.json();
        filteredThreats = [...allThreats];
        renderThreats();
    } catch (error) {
        console.error('Error loading threats:', error);
        // Fallback to inline data if fetch fails
        allThreats = getDefaultThreats();
        filteredThreats = [...allThreats];
        renderThreats();
    }
}

/**
 * Get default threats data (fallback)
 */
function getDefaultThreats() {
    return [
        {
            id: 1,
            type: "SQL Injection",
            severity: "high",
            source: "203.0.113.42",
            timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
            description: "Attempted SQL injection attack detected in login form",
            status: "Blocked",
            affected: "Database Server"
        },
        {
            id: 2,
            type: "Brute Force",
            severity: "high",
            source: "198.51.100.23",
            timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
            description: "Multiple failed login attempts from same IP address",
            status: "Blocked",
            affected: "Authentication System"
        },
        {
            id: 3,
            type: "XSS Attempt",
            severity: "medium",
            source: "192.168.1.105",
            timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
            description: "Cross-site scripting payload detected in user input",
            status: "Blocked",
            affected: "Web Application"
        },
        {
            id: 4,
            type: "Unauthorized Access",
            severity: "high",
            source: "203.0.113.15",
            timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
            description: "Attempted access to restricted admin panel",
            status: "Blocked",
            affected: "Admin Panel"
        },
        {
            id: 5,
            type: "Suspicious Login",
            severity: "medium",
            source: "192.168.1.89",
            timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
            description: "Login from unusual geographic location",
            status: "Investigated",
            affected: "User Account"
        },
        {
            id: 6,
            type: "DDoS Attempt",
            severity: "high",
            source: "Multiple IPs",
            timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
            description: "Distributed denial of service attack detected",
            status: "Mitigated",
            affected: "Web Server"
        },
        {
            id: 7,
            type: "Malware Detection",
            severity: "medium",
            source: "192.168.1.42",
            timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
            description: "Suspicious file upload detected",
            status: "Quarantined",
            affected: "File Upload System"
        },
        {
            id: 8,
            type: "Port Scanning",
            severity: "low",
            source: "203.0.113.88",
            timestamp: new Date(Date.now() - 150 * 60000).toISOString(),
            description: "Port scanning activity detected from external IP",
            status: "Monitored",
            affected: "Network Infrastructure"
        },
        {
            id: 9,
            type: "Data Exfiltration",
            severity: "high",
            source: "Internal",
            timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
            description: "Unusual data transfer volume detected",
            status: "Blocked",
            affected: "Database"
        },
        {
            id: 10,
            type: "Phishing Attempt",
            severity: "low",
            source: "External Email",
            timestamp: new Date(Date.now() - 200 * 60000).toISOString(),
            description: "Phishing email detected and blocked",
            status: "Blocked",
            affected: "Email System"
        }
    ];
}

/**
 * Filter threats by severity
 */
function filterThreats(severity) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-green-500/10', 'border-green-500/30', 'text-green-400');
        btn.classList.add('border-gray-700', 'text-gray-300');
    });
    
    event.target.classList.add('active', 'bg-green-500/10', 'border-green-500/30', 'text-green-400');
    event.target.classList.remove('border-gray-700', 'text-gray-300');

    if (severity === 'all') {
        filteredThreats = [...allThreats];
    } else {
        filteredThreats = allThreats.filter(threat => threat.severity === severity);
    }
    
    renderThreats();
}

/**
 * Render threats to the page
 */
function renderThreats() {
    const container = document.getElementById('threatsContainer');
    
    if (filteredThreats.length === 0) {
        container.innerHTML = `
            <div class="bg-gray-900 border border-green-500/20 rounded-xl p-12 text-center">
                <i data-lucide="shield-check" class="w-16 h-16 text-green-400 mx-auto mb-4"></i>
                <h3 class="text-xl font-bold mb-2">No Threats Found</h3>
                <p class="text-gray-400">No threats match the selected filter criteria.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    container.innerHTML = filteredThreats.map(threat => {
        const severityClass = threat.severity === 'high' ? 'high' : threat.severity === 'medium' ? 'medium' : 'low';
        const statusColor = threat.status === 'Blocked' ? 'text-red-400' : 
                           threat.status === 'Investigated' ? 'text-yellow-400' : 
                           threat.status === 'Mitigated' ? 'text-blue-400' : 'text-green-400';
        
        const icon = threat.type.includes('SQL') ? 'database' :
                    threat.type.includes('Brute') ? 'shield-alert' :
                    threat.type.includes('XSS') ? 'code' :
                    threat.type.includes('DDoS') ? 'network' :
                    threat.type.includes('Malware') ? 'virus' :
                    threat.type.includes('Phishing') ? 'mail' :
                    'alert-triangle';

        return `
            <div class="bg-gray-900 border border-green-500/20 rounded-xl p-6 hover:border-green-500/50 transition-all">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-start space-x-4">
                        <div class="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i data-lucide="${icon}" class="w-6 h-6 text-red-400"></i>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold mb-1">${threat.type}</h3>
                            <p class="text-sm text-gray-400">${threat.description}</p>
                        </div>
                    </div>
                    <span class="threat-badge ${severityClass}">${threat.severity}</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-800">
                    <div>
                        <p class="text-xs text-gray-400 mb-1">Source</p>
                        <p class="font-mono text-sm">${threat.source}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400 mb-1">Affected</p>
                        <p class="text-sm">${threat.affected}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400 mb-1">Status</p>
                        <p class="text-sm font-medium ${statusColor}">${threat.status}</p>
                    </div>
                </div>
                <div class="mt-4 pt-4 border-t border-gray-800">
                    <p class="text-xs text-gray-400">
                        <i data-lucide="clock" class="w-3 h-3 inline mr-1"></i>
                        ${formatRelativeTime(threat.timestamp)}
                    </p>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

