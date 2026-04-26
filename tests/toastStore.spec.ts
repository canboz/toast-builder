import { setActivePinia, createPinia } from 'pinia';
import { useToastStore } from '../src/stores/toastStore';
import { describe, it, expect, beforeEach } from '@jest/globals';

jest.mock('uuid', () => ({
  v4: () => 'test-uuid-123',
}));
describe('Toast Store Tests', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('When updateType is called, both the type and color should be updated.', () => {
    const store = useToastStore();

    store.updateType('error');

    expect(store.currentConfig.type).toBe('error');
    expect(store.currentConfig.backgroundColor).toBe('#ef4444');
  });
});
