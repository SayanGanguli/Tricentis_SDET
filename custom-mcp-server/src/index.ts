import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { env } from '../../config/env.js';

const server = new McpServer({
  name: 'tricentis-sdet-mcp-server',
  version: '1.0.0',
});

server.registerTool(
  'get_application_status',
  {
    title: 'Get application status',
    description: 'Returns the configured application URL without making a network request.',
  },
  async () => ({
    content: [
      {
        type: 'text',
        text: JSON.stringify({
          status: 'configured',
          baseUrl: env.baseUrl,
        }),
      },
    ],
  }),
);

const transport = new StdioServerTransport();
await server.connect(transport);
