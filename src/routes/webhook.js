import express from 'express';
import { webhookController } from '../controllers/webhookController.js';

const router = express.Router();

/**
 * Endpoint สำหรับรับ Webhook จากภายนอก
 */
router.post('/incoming', webhookController.handleWebhook);

/**
 * Endpoint สำหรับให้ Agent ย่อยมาลงทะเบียนตัวเอง
 */
router.post('/agents/register', webhookController.registerAgent);

export default router;
