// The apps' English UI, as the demo mocks show it. Used by the English
// and the Spanish site: the apps ship pt-BR and English only, so a
// Spanish visitor sees what the apps would show them (English).
import type { AppUi } from '../types.ts';

export const uiEn: AppUi = {
  normal: 'NORMAL',
  insert: 'INSERT',
  views: ['Reading', 'Live', 'Source'],
  annaHere: 'Ana is in the note',
  synced: 'up to date',
  syncing: 'syncing',
  offline: 'offline',
  pending: (n: number) => `pending ${n}`,
  paletteQuery: 'Search notes and commands',
  palette: ['New note from template', 'Agenda', 'Split vertically', 'Zen mode'],
  explorerLegend: { move: 'move', enter: 'enter', back: 'back', close: 'close' },
  explorerClosed: 'Explorer closed.',
  explorerReopen: 'opens it again.',
  tuiLegend: { move: 'move', open: 'open', commands: 'commands', help: 'help' },
  projectTabs: ['Board', 'List', 'Tree', 'Cycle', 'Roadmap', 'Reports'],
  roadmapKeys: { bar: 'bar', time: 'move dates', zoom: 'zoom', today: 'today' },
  calLocale: 'en-US',
  calKeys: { month: 'month', week: 'week', today: 'today' },
  ai: {
    title: 'The AI asks for your approval',
    expires: 'expires in 1:42',
    token: 'Token',
    book: 'Book',
    note: 'Note',
    ops: 'Operations',
    reasons: ['Destructive: deletes or moves content.', 'The AI read shared or external content in this run.'],
    approve: 'Approve',
    reject: 'Deny',
    applied: 'Applied as one change (changeset)',
    appliedWhy: 'origin <code>ai:mcp</code> · 4 operations · shows in activity',
    undo: 'Undo AI change',
    rejected: 'Denied. Nothing changed.',
    again: 'See it again',
    undone: 'Undone. The book is back to what it was.',
    undoneWhy: 'the revert is a changeset too: <code>ai:mcp:revert</code>',
  },
};
