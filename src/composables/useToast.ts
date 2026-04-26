import { ref } from 'vue';
import type { NotificationConfig } from '../types';
import { v4 as uuidv4 } from 'uuid'; 

const activeToasts = ref<NotificationConfig[]>([]);

export function useToasts() {
  const addToast = (config: Omit<NotificationConfig, 'id'>) => {
    const id = uuidv4();
    const newToast = { ...config, id };
    
    activeToasts.value.push(newToast);

    if (config.duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, config.duration);
    }
  };

  const removeToast = (id: string) => {
    activeToasts.value = activeToasts.value.filter(t => t.id !== id);
  };

  return { activeToasts, addToast, removeToast };
}