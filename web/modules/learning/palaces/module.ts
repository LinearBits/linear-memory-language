import { Castle, Footprints } from 'lucide-react';
import { defineModule } from '@linearbits/sdk';

/**
 * Memory Palaces: a walkable 2D memory game played in the browser, at
 * `/erp/palaces`. Choose a world, walk Ada and Bit through its hallway and
 * rooms, open each scene anchor, recall the answer, and mark it remembered.
 * The pages live in `@memory/palaces`; progress stays under `lb.erp.palaces.*`
 * and the art atlases load from Learn's `/erp-apps/palaces/`.
 */
export default defineModule({
  id: 'palaces',
  suite: 'kernel',
  title: 'Memory Palaces',
  description:
    'Walk hand-built memory worlds room by room and recall every idea where you left it.',
  icon: Castle,
  category: 'Learning',
  order: 70,
  scope: 'both',
  backendModules: [],
  pages: [
    {
      path: '',
      title: 'Memory Palaces',
      icon: Castle,
      load: () => import('@memory/palaces/pages/PalacesPage'),
    },
    {
      path: 'play/:worldId',
      title: 'Walk a palace',
      icon: Footprints,
      nav: false,
      load: () => import('@memory/palaces/pages/PlayPalacePage'),
    },
  ],
});
