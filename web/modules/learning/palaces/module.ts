import { CastleIcon, FootprintsIcon } from 'lucide-react';
import { defineModule } from '@linearbits/sdk';

/**
 * Memory Palaces: a walkable 2D memory game played in the browser, at
 * `/learn/memory/palaces` (with `/erp/palaces` redirecting to
 * `/learn/memory/worlds`). Choose a
 * world, walk Ada and Bit through its hallway and rooms, open each scene
 * anchor, recall the answer, and mark it remembered. The pages live in
 * `@memory/palaces`; progress stays under `lb.erp.palaces.*` and the art
 * atlases load from Learn's `/erp-apps/palaces/`.
 */
export default defineModule({
  id: 'palaces',
  suite: 'kernel',
  title: 'Memory Palaces',
  description:
    'Walk hand-built memory worlds room by room and recall every idea where you left it.',
  icon: CastleIcon,
  category: 'Learning',
  order: 70,
  scope: 'both',
  basePath: '/learn/memory/palaces',
  featureFlag: 'memory_language',
  backendModules: [],
  pages: [
    {
      path: '',
      title: 'Memory Palaces',
      icon: CastleIcon,
      load: () => import('@memory/palaces/pages/PalacesPage'),
    },
    {
      path: 'play/:worldId',
      title: 'Walk a palace',
      icon: FootprintsIcon,
      nav: false,
      load: () => import('@memory/palaces/pages/PlayPalacePage'),
    },
  ],
});
