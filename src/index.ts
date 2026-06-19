// Cursor — AI-first editor handoff target. Downloadable handoff bundle.
import { defineAiTool } from './define.js';

export default defineAiTool({
  id: 'sh.snapback.ai.cursor', name: 'Cursor', appKey: 'cursor', tint: 'blue',
  letter: 'Cu', version: '1.0.0', installs: '41k', group: 'ide',
  tagline: 'AI-first code editor', description: 'Open the project in Cursor with the handoff briefing.',
  appName: 'Cursor', usesProject: true,
});
