const axios = require('axios');
const { sendNotification } = require('./ntfy-agent');

let lastStatus = 'ONLINE'; // Track the last known status

/**
 * Periodically checks the health of the core NestJS system.
 */
function startWatchdog() {
    console.log('🛰️  Starting Watchdog Agent...');

    // Check system health every 10 seconds
    setInterval(async () => {
        await checkSystemHealth();
    }, 10000);

    console.log('✅ Watchdog Agent is running (Check interval: 10s)');
}

/**
 * Performs a health check on the core system.
 */
async function checkSystemHealth() {
    try {
        const response = await axios.get('http://localhost:3000/status', { timeout: 5000 });

        if (response.status === 200) {
            if (lastStatus === 'OFFLINE') {
                console.log('💖 Core Recovered: Back Online');
                await sendNotification({
                    type: 'SYSTEM_INFO',
                    title: '✅ SYSTEM RECOVERED',
                    description: 'NestJS core system is back online and reachable.',
                    severity: 'INFO',
                    timestamp: new Date().toISOString()
                });
            } else {
                console.log('✅ Core Online');
            }
            lastStatus = 'ONLINE';
        }
    } catch (error) {
        if (lastStatus === 'ONLINE') {
            console.error('⚠️ Watchdog Alert: NestJS Core is down!');

            // Notify via Ntfy only on the first failure
            await sendNotification({
                type: 'CRITICAL_ALERT',
                title: '🚨 SYSTEM DOWN: CORE DISCONNECTED',
                description: `Unable to reach NestJS core system at http://localhost:3000/status. Error: ${error.message}`,
                severity: 'CRITICAL',
                timestamp: new Date().toISOString()
            });
        }
        lastStatus = 'OFFLINE';
    }
}

module.exports = { startWatchdog };
