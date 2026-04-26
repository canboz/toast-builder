import { formatConfigToCode } from '../src/utils/stringUtils';
import { describe, it, expect } from '@jest/globals';

describe('Formatters Tests', () => {
  it('You should clean the Pinia internal keys (those starting with $).', () => {
    const testConfig = {
      type: 'success',
      $id: 'store-123',
      _internal: 'secret',
    };

    const sonuc = formatConfigToCode(testConfig);

    expect(sonuc).not.toContain('$id');
    expect(sonuc).not.toContain('_internal');
    expect(sonuc).toContain('"type": "success"');
  });
});
