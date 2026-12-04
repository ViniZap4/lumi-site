// The apps' English UI, as the demo mocks show it. Used by the English
// and the Spanish site: the apps ship pt-BR and English only, so a
// Spanish visitor sees what the apps would show them (English).
import type { AppUi } from '../types.ts';

export const uiEn: AppUi = {
  normal: 'NORMAL',
  insert: 'INSERT',
  views: ['reading', 'live', 'source'],
  annaHere: 'Ana is in the note',
  synced: 'up to date',
  syncing: 'syncing',
  offline: 'offline',
  pending: (n: number) => `pending ${n}`,
  paletteQuery: 'search commands…',
  palette: ['New note from template', 'Agenda', 'Split vertically', 'Zen mode'],
  explorerLegend: { move: 'move', enter: 'enter', back: 'back', close: 'close' },
  explorerClosed: 'Explorer closed.',
  explorerReopen: 'opens it again.',
  tuiLegend: { move: 'move', open: 'open', commands: 'commands', help: 'help' },
  projectTabs: ['Project', 'Backlog', 'Sprint', 'Roadmap', 'Issues', 'Reports'],
  roadmapFoot: 'average velocity: last 3 sprints · health:',
  onTrack: 'on track',
  calLocale: 'en-US',
  calKeys: { month: 'month', week: 'week', today: 'today' },
  ai: {
    wants: 'Wants to change the book',
    deleteCard: (card: string, board: string) => `<code>card.delete</code> “${card}” in <i>${board}</i>`,
    moveCards: (lane: string) => `<code>card.move</code> 3 cards to <i>${lane}</i>`,
    why: 'Why it asks: deleting is destructive · the run read a shared book',
    approve: 'Approve',
    reject: 'Decline',
    expires: 'expires in 2 min',
    applied: 'Applied as one change (changeset)',
    appliedWhy: 'origin <code>ai:mcp</code> · 4 operations · shows in activity',
    undo: 'Undo AI change',
    rejected: 'Declined. Nothing changed.',
    again: 'See it again',
    undone: 'Undone. The book is back to what it was.',
    undoneWhy: 'the revert is a changeset too: <code>ai:mcp:revert</code>',
  },
};
