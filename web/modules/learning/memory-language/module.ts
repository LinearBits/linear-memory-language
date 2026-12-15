import { BookOpenText } from 'lucide-react';
import { defineModule } from '@linearbits/sdk';

export default defineModule({
  id: 'memory-language',
  suite: 'kernel',
  title: 'Memory Language',
  description: 'The BigO City field grammar: read a scene, name the pattern, then practice it.',
  icon: BookOpenText,
  category: 'Learning',
  order: 31,
  scope: 'both',
  featureFlag: 'memory_language',
  backendModules: [],
  pages: [
    {
      path: '',
      href: '/learn/memory-language',
      title: 'Memory Language',
      icon: BookOpenText,
    },
  ],
});
