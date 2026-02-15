import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  defaultAgentUrl: process.env.DEFAULT_AGENT_URL || 'http://localhost:4000/task',
};
