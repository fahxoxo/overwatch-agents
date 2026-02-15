import { agentRegistry } from '../services/agentRegistry.js';
import { dispatcher } from '../services/dispatcher.js';

/**
 * Webhook Controller
 * รับวิเคราะห์ Payload และตัดสินใจว่าจะส่งงานให้ Agent คนไหน
 */
export const webhookController = {
    async handleWebhook(req, res) {
        const payload = req.body;

        // Validation ขั้นพื้นฐาน
        if (!payload || Object.keys(payload).length === 0) {
            console.warn('[WebhookController] วิเคราะห์แล้วพบว่า Payload ว่างเปล่า');
            return res.status(400).json({
                error: 'Invalid Payload',
                message: 'วิเคราะห์แล้วพบว่า Payload ว่างเปล่า ไม่สามารถดำเนินการต่อได้ครับ Maker'
            });
        }

        console.log('[WebhookController] Received new payload:', JSON.stringify(payload));

        // 1. ระบุเป้าหมาย Agent (จาก payload metadata หรือ default)
        const targetAgentId = payload.agentId || payload.target;
        let targetAgent = agentRegistry.getAgent(targetAgentId);

        // 2. ถ้าระบุเป็นประเภทงาน (taskType) ให้ลองค้นหาจาก capability
        if (!targetAgent && payload.taskType) {
            targetAgent = agentRegistry.findAgentByCapability(payload.taskType);
        }

        if (!targetAgent) {
            console.warn('[WebhookController] วิเคราะห์แล้วไม่พบ Agent ที่เหมาะสมสำหรับ Payload นี้');
            return res.status(404).json({
                error: 'Target Agent not found',
                message: 'วิเคราะห์แล้วไม่พบ Agent ที่เหมาะสมสำหรับงานนี้ครับ Maker'
            });
        }

        // 3. Dispatch งานไปยัง Agent
        const result = await dispatcher.dispatch(targetAgent, payload);

        if (result.success) {
            console.log(`[WebhookController] กระจายงานไปยัง Agent ${targetAgentId} สำเร็จ`);
            return res.status(200).json({
                status: 'success',
                message: `รับทราบครับ Maker ระบบทำการกระจายงานไปยัง Agent ${targetAgentId} เรียบร้อยแล้วครับ`,
                agentResponse: result.data
            });
        } else {
            console.error(`[WebhookController] เกิดข้อผิดพลาดในการ Dispatch งานไปยัง Agent ${targetAgentId}`);
            return res.status(502).json({
                status: 'failed',
                message: 'วิเคราะห์แล้วพบว่า Agent ย่อยไม่ตอบสนองหรือเกิดข้อผิดพลาดในการเชื่อมต่อครับ Maker',
                error: result.error
            });
        }
    },

    async registerAgent(req, res) {
        const { id, url, capabilities } = req.body;
        if (!id || !url) {
            console.warn('[WebhookController] การลงทะเบียนล้มเหลวเนื่องจากข้อมูลไม่ครบถ้วน');
            return res.status(400).json({ error: 'Missing required fields: id, url' });
        }
        agentRegistry.registerAgent(id, url, capabilities);
        console.log(`[WebhookController] ลงทะเบียน Agent: ${id} เข้าระบบสำเร็จ`);
        res.status(201).json({
            message: `รับทราบครับ Maker ลงทะเบียน Agent: ${id} เข้าระบบสำเร็จแล้วครับ`
        });
    }
};
