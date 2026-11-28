import { join } from 'node:path'
import { GENERIC_ACP_DIALECT } from '../acp/acp-dialects/acp-dialect'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { deliverJcodeInstructions } from '../acp/launch/acp-instructions'

export const JCODE_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'jcode',
  command: 'jcode',
  args: () => ['acp'],
  env: {},
  dialect: GENERIC_ACP_DIALECT,
  approvalEnforcement: 'none',
  loginCommand: [],
  account: directoryAccountBinding('JCODE_HOME', (homePath) => join(homePath, '.jcode')),
  installDirectories: ({ homePath }) => [join(homePath, '.local', 'bin')],
  instructions: deliverJcodeInstructions,
  instructionsInWorkspace: true,
  botToolsOff: 'Jcode ACP ignores session MCP servers.',
  modelDiscovery: {
    kind: 'unavailable',
    reason: 'Jcode lists models inside a session it cannot delete'
  },
  keepsEverySession: true,
  transcriptImport: null,
  sessionHistory: {
    rowAgents: [],
    rowSessionId: (link) => link.handle.nativeId,
    parseResumeArgs: () => null
  }
}
