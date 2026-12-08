import {focusClearedChoice} from './choice-clear-focus.ts';

/** Preserve the listening-specific entry point for the existing contract. */
export function focusClearedListeningChoice(origin:HTMLButtonElement):boolean {
  return focusClearedChoice(origin,'radio');
}
