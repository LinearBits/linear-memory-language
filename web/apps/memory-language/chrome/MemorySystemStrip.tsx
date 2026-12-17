import {
  BookOpen,
  Building2,
  BrainCircuit,
  Castle,
  ChevronDown,
  DoorOpen,
  Layers,
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { cn, focusRing } from '@linearbits/sdk/ui';
import { navigateToAppUrl } from '@/lib/navigation/appRoute';
import { useNavigationFocusHandoff } from '@/lib/chrome/useNavigationFocusHandoff';
import { useMediaQuery } from '@/lib/utils/useMediaQuery';
import './memorySystemStrip.css';

const TABS = [
  { label: 'Overview', href: '/learn/memory', icon: Layers },
  { label: 'Big O City 3D', href: '/learn/memory/city', icon: Building2 },
  { label: 'Room Library', href: '/learn/memory/city/rooms', icon: BookOpen },
  { label: 'Field Grammar', href: '/learn/memory-language', icon: BookOpen },
  { label: 'Palaces 2D', href: '/learn/memory/palaces', icon: Castle },
  { label: 'Memory House', href: '/learn/memory-rooms', icon: DoorOpen },
  { label: 'Mind Maps', href: '/learn/mind-maps', icon: BrainCircuit },
] as const;

const COMPACT_TARGET = ['.memory-system-strip__trigger'];
const WIDE_TARGET = ['.memory-system-strip [aria-current]', '.memory-system-strip__link'];

function isActive(tab: (typeof TABS)[number], path: string) {
  if (tab.href === '/learn/memory/city') {
    return path === tab.href || path === '/learn/memory/city/grammar';
  }
  return path === tab.href || (tab.href !== '/learn/memory' && path.startsWith(`${tab.href}/`));
}

export function MemorySystemStrip({ activeHref }: { readonly activeHref: string }) {
  const compact = useMediaQuery('(max-width: 959px)');
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = activeHref.replace(/\/+$/, '');
  const active = TABS.find((tab) => isActive(tab, pathname)) ?? TABS[0];
  const ActiveIcon = active.icon;
  const collapsed = compact && !open;
  useNavigationFocusHandoff('.memory-system-strip', compact ? COMPACT_TARGET : WIDE_TARGET);

  useEffect(() => setOpen(false), [activeHref, compact]);

  useEffect(() => {
    if (!compact || !open) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [compact, open]);

  return (
    <nav
      ref={navRef}
      aria-label="Memory System spaces"
      className="memory-system-strip"
      data-compact={compact ? '' : undefined}
      onBlur={(event) => {
        if (compact && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (!compact || !open || event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        hidden={!compact}
        aria-label={`Memory System spaces, ${active.label}`}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(focusRing, 'memory-system-strip__trigger')}
        onClick={() => setOpen((expanded) => !expanded)}
      >
        <ActiveIcon aria-hidden="true" />
        <span>{active.label}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      <div
        id={panelId}
        className="memory-system-strip__links"
        hidden={collapsed}
        inert={collapsed}
        aria-hidden={collapsed ? true : undefined}
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <a
              key={tab.href}
              href={tab.href}
              aria-current={
                tab === active ? (tab.href === pathname ? 'page' : 'location') : undefined
              }
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                )
                  return;
                event.preventDefault();
                if (compact) {
                  setOpen(false);
                  triggerRef.current?.focus();
                }
                navigateToAppUrl(tab.href);
              }}
              className={cn(focusRing, 'memory-system-strip__link')}
            >
              <Icon aria-hidden="true" />
              <span>{tab.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
