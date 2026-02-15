import axios from 'axios';

/**
 * Dispatcher Service
 * ทำหน้าที่กระจาย Payload ไปยัง Agent ย่อยผ่าน HTTP Request
 */
export const dispatcher = {
    async dispatch(agent, payload) {
        console.log(`[Dispatcher] Forwarding task to Agent: ${agent.id} at ${agent.url}`);
        try {
            const response = await axios.post(agent.url, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    'X-Agent-Hub-Source': 'API-Gateway'
                }
            });
            return {
                success: true,
                agentId: agent.id,
                status: response.status,
                data: response.data
            };
        } catch (error) {
            console.error(`[Dispatcher] Failed to dispatch to Agent: ${agent.id}`, error.message);
            return {
                success: false,
                agentId: agent.id,
                error: error.message
            };
        }
    }
};
