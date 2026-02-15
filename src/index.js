import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { config } from './config/index.js';
import webhookRoutes from './routes/webhook.js';

const app = express();

// Middleware Setup
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url}`);
    next();
});

// health check
app.get('/health', (req, res) => {
    console.log('[Health] Check received');
    res.status(200).json({ status: 'UP', service: 'Agent Hub API Gateway' });
});

// API Routes
app.use('/api/webhook', webhookRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({
        error: 'Internal Server Error',
        message: 'เกิดข้อผิดพลาดภายในระบบ Gateway ครับ Maker'
    });
});

app.listen(config.port, () => {
    console.log(`
=========================================
📡 Agent Hub API Gateway: ระบบพร้อมทำงาน
🚀 Maker: ระบบเตรียมพร้อมสำหรับการดักจับ Webhook
🔗 Listening on: http://localhost:${config.port}
=========================================
  `);
});
