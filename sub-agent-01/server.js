const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { sendNotification } = require('./agents/ntfy-agent');
const { generateReport } = require('./agents/pdf-agent');
const { sendDiscordAlert } = require('./agents/discord-agent');
const { sendEmail } = require('./agents/email-agent');
const { initCronJobs } = require('./cron-jobs');
const { startWatchdog } = require('./agents/watchdog-agent');
const { translate } = require('./agents/translator-agent');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 4000;
const HUB_URL = 'http://localhost:3002/api/webhook/agents/register';

// Auto-registration function
async function registerToHub() {
    try {
        await axios.post(HUB_URL, {
            id: 'sub-agent-01',
            url: `http://localhost:${PORT}/dispatch`,
            capabilities: ['ACCIDENT', 'FIRE', 'SYSTEM_STATUS']
        });
        console.log('✅ Registered to Agent Hub Gateway');
    } catch (error) {
        console.warn('⚠️ Hub Gateway not reached for registration. Is it running?');
    }
}

// Initialize Automated Tasks
initCronJobs();
startWatchdog();
registerToHub();

// Middleware Configuration
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Dispatch Route
app.post(['/dispatch', '/task'], async (req, res) => {
    console.log('🚨 ALERT RECEIVED:', JSON.stringify(req.body, null, 2));

    // Translate incident text if available
    if (req.body.text) {
        req.body.originalText = req.body.text; // Keep original for reference
        req.body.text = translate(req.body.text);
        console.log(`🌍 Translated Text: ${req.body.text}`);
    }

    // ส่งการแจ้งเตือนผ่าน Ntfy
    await sendNotification(req.body);

    // ส่งการแจ้งเตือนผ่าน Discord
    await sendDiscordAlert(req.body);

    // ส่งการแจ้งเตือนผ่าน Email
    await sendEmail(req.body);

    // สร้างรายงาน PDF
    await generateReport(req.body);

    res.status(200).json({ status: 'received', agent: 'Sub-Agent 01' });
});

// Task Info (for GET requests)
app.get('/task', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'วิเคราะห์แล้วพบว่า Endpoint พร้อมรับงานแบบ POST แล้วครับ Maker'
    });
});

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', agent: 'Sub-Agent 01' });
});

app.listen(PORT, () => {
    console.log(`
=========================================
🤖 Sub-Agent 01 พร้อมรับงานแล้ว!
📡 Listening on: http://localhost:${PORT}
🚩 Route: POST /dispatch
=========================================
    `);
});
