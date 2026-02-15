const axios = require('axios');

/**
 * Ntfy Agent Module
 * ทำหน้าที่ส่งการแจ้งเตือนไปยัง Ntfy.sh
 */
async function sendNotification(incidentData) {
    const topic = 'overwatch-alert-vru-unique-999'; // ใช้ชื่อที่ Unique ขั้นสุดเพื่อหนีการจองหรือ Rate limit ของชื่อใกล้เคียง
    const url = `https://ntfy.sh/${topic}`;

    console.log(`[NtfyAgent] Sending notification to topic: ${topic}`);

    try {
        const response = await axios.post(url, `🚨 EMERGENCY ALERT!\n${incidentData.type || 'UNKNOWN'} - ${incidentData.text || 'No description provided'}`, {
            headers: {
                'Title': 'Overwatch Agent Alert',
                'Priority': 'high',
                'Tags': 'warning'
            }
        });

        console.log('[NtfyAgent] Notification sent successfully');
        return true;
    } catch (error) {
        console.error('[NtfyAgent] Failed to send notification:', error.message);
        return false;
    }
}

module.exports = { sendNotification };
