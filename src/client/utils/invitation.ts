import {paths} from '@/common/app/paths';
import {ParticipantId} from '@/common/Types';

export function participantUrl(id: ParticipantId): string {
  const page = id.startsWith('s') ? paths.SPECTATOR : paths.PLAYER;
  const url = new URL(page, window.location.href);
  url.searchParams.set('id', id);
  return url.href;
}

// A participant link selects a seat on this server. Never navigate to an
// arbitrary pasted target or accept the organizer's private game URL here.
export function readInvitation(value: string): string | undefined {
  try {
    const url = new URL(value.trim(), window.location.href);
    const id = url.searchParams.get('id') ?? '';
    if (!/^[ps][0-9a-f]{1,12}$/.test(id)) {
      return undefined;
    }
    const target = participantUrl(id as ParticipantId);
    const expected = new URL(target);
    if (url.origin === expected.origin && url.pathname === expected.pathname) {
      return target;
    }
  } catch {
    // The form shows an inline error and keeps the text editable.
  }
  return undefined;
}

export async function copyInvitation(link: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(link);
      return true;
    }
  } catch {
    // Clipboard permission was denied. Try the fallback used on HTTP hosts.
  }
  const input = document.createElement('textarea');
  input.value = link;
  input.readOnly = true;
  input.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  const focused = document.activeElement;
  document.body.appendChild(input);
  try {
    input.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    input.remove();
    if (focused instanceof HTMLElement) {
      focused.focus({preventScroll: true});
    }
  }
}
