import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Globe2Icon, StarIcon } from 'lucide-react';
import {
  adminEmailAllowedForProfile,
  isAdminTier,
  profileCanAccessModule,
} from '@linearbits/shared/permissions';
import { listFocusables, tabWrapTarget } from '@linearbits/shared/ui/focusable';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { validateMemoryRoomReason } from '@/lib/memory/memoryRoomPublishStatus';
import { useAuthOptional } from '@/platform/session/authContext';
import { setPlatformDefaultMemoryRoom } from '@/platform/api/memoryRoomDefaultApi';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';

export function MemoryRoomPlatformDefaultControl({
  itemId,
  title,
  room,
  showBadge = true,
}: Readonly<{
  itemId: string;
  title: string;
  room: ProblemMemoryRoom;
  showBadge?: boolean;
}>) {
  const runtime = useAppRuntime();
  const auth = useAuthOptional();
  const allowed =
    !auth?.loading &&
    Boolean(auth?.userId) &&
    !auth?.isAnonymous &&
    !auth?.impersonating &&
    isAdminTier(auth?.profile) &&
    adminEmailAllowedForProfile(auth?.profile) &&
    profileCanAccessModule(auth?.profile ?? null, 'content', 'manage');
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const reasonError = validateMemoryRoomReason(reason);
  // The plate this control is showing. A save settles against the plate it was
  // made for: stepping on (Escape closes the form mid-save) keeps this
  // instance, and the late answer must not close, clear or blame the next one.
  const plateKey = `${itemId}\0${room.id}`;
  const plateKeyRef = useRef(plateKey);
  plateKeyRef.current = plateKey;

  useEffect(() => {
    setOpen(false);
    setReason('');
    setError('');
    setSaving(false);
  }, [itemId, room.id]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!allowed) return null;
  if (room.isDefault) {
    if (!showBadge) return null;
    return (
      <span className="mroom-plate__pick-badge" data-pick="platform">
        <Globe2Icon aria-hidden="true" /> Platform default
      </span>
    );
  }

  return (
    <>
      <button
        tabIndex={0}
        ref={buttonRef}
        type="button"
        className="mroom-plate__pick-action"
        aria-label={`Set ${room.name} as platform default memory room for ${title}`}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <StarIcon aria-hidden="true" />
        <span className="mroom-plate__platform-action-label">Set platform default</span>
      </button>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="mroom-plate__platform-backdrop"
              onClick={(event) => {
                event.stopPropagation();
                if (event.target === event.currentTarget && !saving) setOpen(false);
              }}
            >
              <form
                id={id}
                className="mroom-plate__platform-form"
                role="dialog"
                aria-modal="true"
                aria-label={`Set platform default for ${title}`}
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => {
                  if (event.key === 'Tab') {
                    const target = tabWrapTarget(
                      listFocusables(event.currentTarget),
                      document.activeElement,
                      event.shiftKey,
                    );
                    if (target) {
                      event.preventDefault();
                      target.focus();
                    }
                    return;
                  }
                  if (event.key !== 'Escape') return;
                  event.stopPropagation();
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (saving || reasonError) return;
                  setSaving(true);
                  setError('');
                  const savedFor = plateKey;
                  void setPlatformDefaultMemoryRoom(itemId, room.id, reason.trim(), runtime).then(
                    () => {
                      if (plateKeyRef.current !== savedFor) return;
                      setSaving(false);
                      setOpen(false);
                      setReason('');
                    },
                    (failure: unknown) => {
                      if (plateKeyRef.current !== savedFor) return;
                      setSaving(false);
                      setError(
                        failure instanceof Error
                          ? failure.message
                          : 'The platform default could not be saved.',
                      );
                    },
                  );
                }}
              >
                <label htmlFor={`${id}-reason`}>Reason for changing the platform default</label>
                <span>3–500 characters; this change is recorded in the audit log.</span>
                <input
                  ref={inputRef}
                  id={`${id}-reason`}
                  value={reason}
                  maxLength={500}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Why should this room open first?"
                />
                <div className="mroom-plate__platform-actions">
                  <button
                    tabIndex={saving ? -1 : 0}
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      setOpen(false);
                      buttonRef.current?.focus();
                    }}
                  >
                    Cancel
                  </button>
                  <button tabIndex={0} type="submit" disabled={saving || Boolean(reasonError)}>
                    {saving ? 'Saving…' : 'Save default'}
                  </button>
                </div>
                {error ? <p role="alert">{error}</p> : null}
              </form>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
