import type { Plugin, TranslationAdapter } from '@yandu/types';
import { translate } from '@vitalets/google-translate-api';

const TRANSLATE_TIMEOUT_MS = 15_000;

class GoogleTranslateAdapter implements TranslationAdapter {
  id = 'google-free';
  name = 'Google Translate';
  supportsStreaming = false;
  maxTextLength = 5000;
  supportsMirrorUrl = true;

  async translate(
    text: string,
    targetLanguage: string,
    options?: { baseUrl?: string }
  ): Promise<string> {
    if (!text.trim()) return text;

    let host = options?.baseUrl;
    if (host) {
      host = host.replace(/^https?:\/\//, '');
    }

    const result = await translate(text, {
      from: 'auto',
      to: targetLanguage,
      host,
      fetchOptions: { signal: AbortSignal.timeout(TRANSLATE_TIMEOUT_MS) },
    });

    return result.text;
  }
}

export default {
  name: '@yandu/plugin-translate-google-free',
  version: '1.0.0',
  register(system) {
    const adapter = new GoogleTranslateAdapter();
    system.capabilities.register(
      { type: 'translation', id: adapter.id, name: adapter.name },
      adapter
    );
  },
} satisfies Plugin;
