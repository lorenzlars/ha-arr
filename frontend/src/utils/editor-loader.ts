import * as Logger from './logger';
import * as Constants from '../config/constants';
import type * as Editor from '../rendering/editor/editor';

export function editorModuleUrl(cardUrl: string): string {
  const url = new URL('./editor-dev.js', cardUrl);

  url.search = new URL(cardUrl).search;

  return url.href;
}

export function adoptEditorComponent(module: unknown, tagName: string): void {
  const editorModule = module as Partial<typeof Editor> | undefined | null;
  const component = editorModule?.HaArrCardEditor;

  if (typeof component !== 'function') {
    throw new Error(
      'HA Arr: the editor file was found but is not the editor of this card. ' +
        'Reinstall HA Arr through the Marketplace so that all of its files are replaced together. ' +
        'The card itself is unaffected.',
    );
  }

  const editorVersion = editorModule?.EDITOR_VERSION;
  if (editorVersion !== Constants.VERSION.CURRENT) {
    Logger.warn(
      `Editor file is v${editorVersion ?? 'unknown'} but the card is v${Constants.VERSION.CURRENT}. ` +
        'Both files come from the same release, so one of them is stale. Hard-refresh the ' +
        'browser, and if that does not help, reinstall HA Arr so that card and editor are ' +
        'replaced together.',
    );
  }

  if (!customElements.get(tagName)) {
    customElements.define(tagName, component as CustomElementConstructor);
  }
}
