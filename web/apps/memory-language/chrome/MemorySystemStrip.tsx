import { Building2, BrainCircuit, Castle, DoorOpen, Layers } from 'lucide-react';
import { chromeText, cn, focusRing } from '@linearbits/sdk/ui';
import { navigateToAppUrl } from '@/lib/navigation/appRoute';

const TABS = [
  { label: 'Overview', href: '/learn/memory', icon: Layers },
  { label: 'Big O City 3D', href: '/learn/memory/city', icon: Building2 },
  { label: 'Room Library', href: '/learn/memory/city/rooms', icon: Building2 },
  { label: 'Palaces 2D', href: '/learn/memory/palaces', icon: Castle },
  { label: 'Memory House', href: '/learn/memory-rooms', icon: DoorOpen },
  { label: 'Mind Maps', href: '/learn/mind-maps', icon: BrainCircuit },
] as const;

export function MemorySystemStrip({ activeHref }: { readonly activeHref: string }) {
  return (
    <nav
      aria-label="Memory System spaces"
      className="flex flex-wrap items-stretch gap-x-3 border-b border-edge bg-panel px-4"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active =
          tab.href === '/learn/memory'
            ? activeHref === '/learn/memory'
            : tab.href === '/learn/memory/city'
              ? activeHref === '/learn/memory/city' || activeHref === '/learn/memory/city/grammar'
              : activeHref === tab.href || activeHref.startsWith(`${tab.href}/`);
        return (
          <a
            key={tab.href}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              event.preventDefault();
              navigateToAppUrl(tab.href);
            }}
            className={cn(
              chromeText.xs,
              focusRing,
              'inline-flex min-h-10 items-center gap-1.5 border-b-2 px-1 py-1 font-medium transition-colors',
              active ? 'border-accent text-ink' : 'border-transparent text-ink3 hover:text-ink',
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
            <span>{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
