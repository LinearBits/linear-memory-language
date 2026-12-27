import { BookOpenTextIcon, Building2Icon, DoorOpenIcon, LibraryBigIcon } from 'lucide-react';
import { defineModule } from '@linearbits/sdk';

/**
 * Big O City and Memory Language: the explorable 3D city of 16 algorithm
 * districts, the library of Memory Language rooms, and the grammar every
 * room follows, at `/learn/memory/city` (with `/erp/big-o-city` redirecting
 * to `/learn/memory/worlds`). The pages live in `@memory/city`; Learn serves the runtime data from
 * `public/erp-apps/big-o-city/`.
 */
export default defineModule({
  id: 'big-o-city',
  suite: 'kernel',
  title: 'Big O City',
  description:
    'An explorable 3D city of algorithm districts, the Memory Language room library, and its grammar.',
  icon: Building2Icon,
  category: 'Learning',
  order: 60,
  scope: 'both',
  basePath: '/learn/memory/city',
  featureFlag: 'memory_language',
  backendModules: [],
  pages: [
    {
      path: '',
      title: 'The city',
      icon: Building2Icon,
      load: () => import('@memory/city/pages/CityPage'),
    },
    {
      path: 'rooms',
      title: 'Room library',
      icon: LibraryBigIcon,
      load: () => import('@memory/city/pages/RoomLibraryPage'),
    },
    {
      path: 'rooms/:slug',
      title: 'Memory room',
      icon: DoorOpenIcon,
      nav: false,
      load: () => import('@memory/city/pages/RoomDetailPage'),
    },
    {
      path: 'grammar',
      title: 'Memory Language grammar',
      icon: BookOpenTextIcon,
      load: () => import('@memory/city/pages/GrammarPage'),
    },
  ],
});
