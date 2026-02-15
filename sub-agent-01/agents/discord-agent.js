const axios = require('axios');

/**
 * Sends an alert to a Discord channel via Webhook.
 * @param {Object} incidentData - The data object containing incident details.
 */
async function sendDiscordAlert(incidentData) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl || webhookUrl === 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        console.warn('⚠️ DISCORD_WEBHOOK_URL is not set. Skipping Discord alert.');
        return;
    }

    try {
        const payload = {
            embeds: [
                {
                    title: `รับแจ้งเหตุ : ${incidentData.type || 'Unknown'}`,
                    description: incidentData.description || 'ไม่มีรายละเอียดเพิ่มเติม',
                    color: 16711680, // Decimal code for Red
                    footer: {
                        text: 'Overwatch AI System'
                    },
                    timestamp: new Date().toISOString(),
                    fields: [
                        {
                            name: 'ความรุนแรง',
                            value: incidentData.severity || 'ไม่ได้ระบุ',
                            inline: true
                        },
                        {
                            name: 'สถานะ',
                            value: incidentData.status || 'Active',
                            inline: true
                        },
                        {
                            name: 'สถานที่',
                            value: incidentData.location ? incidentData.location.address : 'ไม่ได้ระบุ',
                            inline: false
                        }
                    ]
                }
            ]
        };

        await axios.post(webhookUrl, payload);
        console.log('🚀 Discord alert sent successfully!');
    } catch (error) {
        console.error('❌ Error sending Discord alert:', error.response ? error.response.data : error.message);
    }
}

module.exports = { sendDiscordAlert };
