/**
 * Agent Registry Module
 * รับผิดชอบในการจัดการฐานข้อมูลของ Agent ย่อยที่ลงทะเบียนในระบบ
 */
class AgentRegistry {
    constructor() {
        this.agents = new Map();
    }

    registerAgent(id, url, capabilities = []) {
        this.agents.set(id, { id, url, capabilities });
        console.log(`[AgentRegistry] Registered Agent: ${id} at ${url}`);
    }

    getAgent(id) {
        return this.agents.get(id);
    }

    getAllAgents() {
        return Array.from(this.agents.values());
    }

    findAgentByCapability(capability) {
        return this.getAllAgents().find(agent => agent.capabilities.includes(capability));
    }
}

export const agentRegistry = new AgentRegistry();
