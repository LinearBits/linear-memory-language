/**
 * @vitest-environment happy-dom
 */
import { describe, expect, it, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { MemoryLanguageCodeGuideDialog } from './MemoryLanguageCodeGuideDialog';
import {
  MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS,
  MEMORY_LANGUAGE_CODE_GUIDE_SPREADS,
} from './memoryLanguageCodeGuideData';
import { MEMORY_LANGUAGE_QUIZ_CHAPTERS } from './memoryLanguageQuizData';

/** Learn serves the art; vitest runs from linear-bits-oss/web. */
const LEARN_PUBLIC = join(process.cwd(), 'public');

describe('MemoryLanguageCodeGuideDialog', () => {
  it('covers all comparisons in two-card spreads with three code languages and real images', () => {
    const entries = MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.flatMap((chapter) => chapter.entries);
    const questions = new Map(
      MEMORY_LANGUAGE_QUIZ_CHAPTERS.flatMap((chapter) =>
        chapter.questions.map((question) => [question.id, question] as const),
      ),
    );
    expect(entries).toHaveLength(74);
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length);
    expect(MEMORY_LANGUAGE_CODE_GUIDE_SPREADS).toHaveLength(37);
    for (const chapter of MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS) {
      expect(chapter.entries.length % 2).toBe(0);
    }
    for (const spread of MEMORY_LANGUAGE_CODE_GUIDE_SPREADS) {
      expect(spread.entries).toHaveLength(2);
      expect(spread.entries.every((entry) => spread.chapter.entries.includes(entry))).toBe(true);
    }
    for (const entry of entries) {
      expect(entry.imageIds.length + (entry.assets?.length ?? 0)).toBeGreaterThan(0);
      for (const language of ['java', 'python', 'go'] as const) {
        expect(entry.code[language].trim().length).toBeGreaterThan(0);
      }
      for (const id of entry.imageIds) {
        const question = questions.get(id);
        expect(question, entry.id + ': ' + id).toBeTruthy();
        if (question?.artKey) {
          const thumb = MEMORY_LANGUAGE_CIPHER_ART[question.artKey]?.thumb;
          expect(thumb).toMatch(/\.webp$/);
          expect(existsSync(join(LEARN_PUBLIC, thumb))).toBe(true);
        } else {
          expect(question?.imagePath).toMatch(/\.webp$/);
          expect(existsSync(join(LEARN_PUBLIC, String(question?.imagePath)))).toBe(true);
        }
      }
      for (const asset of entry.assets ?? []) {
        expect(asset.src).toMatch(/\.webp$/);
        expect(asset.alt.trim()).not.toBe('');
        expect(existsSync(join(LEARN_PUBLIC, asset.src))).toBe(true);
      }
    }
  });

  it('shows Java, Python, and Go together on the left and switches City images on the right', () => {
    render(<MemoryLanguageCodeGuideDialog onClose={vi.fn()} />);
    const panel = screen.getByRole('dialog', { name: 'Code ↔ picture guide' });
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(panel.querySelectorAll('.mlcg-card')).toHaveLength(2);

    const array = panel.querySelector('[data-guide-entry="array"]') as HTMLElement;
    expect(array).toBeTruthy();
    const codePanel = within(array).getByRole('region', { name: 'Array / list code examples' });
    expect(within(array).getByRole('region', { name: 'Array / list City image' })).toBeTruthy();
    expect(codePanel.querySelectorAll('code')).toHaveLength(3);
    expect(
      within(codePanel).getByRole('region', { name: 'Array / list code in Java' }).textContent,
    ).toContain('int[] nums = {2, 7, 11}');
    expect(
      within(codePanel).getByRole('region', { name: 'Array / list code in Python' }).textContent,
    ).toContain('nums = [2, 7, 11]');
    expect(
      within(codePanel).getByRole('region', { name: 'Array / list code in Go' }).textContent,
    ).toContain('nums := []int{2, 7, 11}');
    expect(array.querySelector('figure img')?.getAttribute('src')).toBe(
      MEMORY_LANGUAGE_CIPHER_ART['setting/pantry-run']?.thumb,
    );

    const gallery = within(array).getByRole('group', { name: 'Images for Array / list' });
    fireEvent.click(within(gallery).getByRole('button', { name: /^Show image 2:/ }));
    expect(array.querySelector('figure img')?.getAttribute('src')).toBe(
      MEMORY_LANGUAGE_CIPHER_ART['prop/open-lids-behind']?.thumb,
    );
  });

  it('keeps keyboard focus on Previous and Next when they reach either end', () => {
    render(<MemoryLanguageCodeGuideDialog onClose={vi.fn()} />);
    const panel = screen.getByRole('dialog', { name: 'Code ↔ picture guide' });
    const previous = within(panel).getByRole('button', { name: /Previous/ });
    const next = within(panel).getByRole('button', { name: /^Next/ });
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    fireEvent.click(next);
    expect(previous.hasAttribute('aria-disabled')).toBe(false);
    previous.focus();
    fireEvent.click(previous);
    // `disabled` would drop the focus to <body> on the first spread.
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).toBe(previous);
    fireEvent.click(previous);
    expect(panel.querySelector('[data-guide-entry="array"]')).toBeTruthy();

    const last = MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.length;
    fireEvent.click(within(panel).getByRole('button', { name: new RegExp(`^Chapter ${last}:`) }));
    next.focus();
    for (let spread = 0; spread < MEMORY_LANGUAGE_CODE_GUIDE_SPREADS.length; spread += 1) {
      fireEvent.click(next);
    }
    expect(next.getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).toBe(next);
    expect(panel.querySelector('.mlqd-position')?.textContent).toContain(
      `Spread ${MEMORY_LANGUAGE_CODE_GUIDE_SPREADS.length} of`,
    );
  });

  it('turns pages, jumps chapters, minimizes, expands and closes', () => {
    const onClose = vi.fn();
    render(<MemoryLanguageCodeGuideDialog onClose={onClose} />);
    const panel = screen.getByRole('dialog', { name: 'Code ↔ picture guide' });
    const spread = panel.querySelector('.mlcg-spread') as HTMLElement;
    spread.scrollTop = 300;
    fireEvent.click(within(panel).getByRole('button', { name: /^Next/ }));
    expect(spread.scrollTop).toBe(0);
    expect(panel.querySelector('[data-guide-entry="hash-map"]')).toBeTruthy();

    fireEvent.click(within(panel).getByRole('button', { name: 'Chapter 2: Scanning and order' }));
    expect(panel.querySelector('[data-guide-entry="sorting"]')).toBeTruthy();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(panel.querySelector('[data-guide-entry="two-pointers"]')).toBeTruthy();

    fireEvent.click(within(panel).getByRole('button', { name: 'Minimize the code guide' }));
    expect(panel.closest('.mlcg-scrim')?.hasAttribute('hidden')).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /Code ↔ picture guide/ }));
    expect(panel.closest('.mlcg-scrim')?.hasAttribute('hidden')).toBe(false);
    fireEvent.click(within(panel).getByRole('button', { name: 'Close the code guide' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
