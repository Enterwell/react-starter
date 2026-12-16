import { toast } from 'sonner';

import {
  showNotification,
  showSuccessNotification,
  showErrorNotification,
  showWarningNotification,
  showInfoNotification,
  showDefaultErrorNotification
} from '@/services/NotificationsService';

describe('Notifications service', () => {
  afterEach(() => {
    toast.dismiss();
  });

  it.each([
    ['success', showSuccessNotification, 3000],
    ['error', showErrorNotification, Infinity],
    ['warning', showWarningNotification, Infinity],
    ['info', showInfoNotification, Infinity]
  ])('shows a %s notification with its default duration', (type, show, duration) => {
    show('Message');

    expect(toast.getToasts()).toMatchObject([{ title: 'Message', type, duration }]);
  });

  it('keeps the default error open until dismissed', () => {
    showDefaultErrorNotification();

    expect(toast.getToasts()).toMatchObject([{
      title: 'Trenutno nije moguće dohvatiti podatke. Osvježite stranicu da biste pokušali ponovno.',
      type: 'error',
      duration: Infinity
    }]);
  });

  it('supports custom timeouts and closes only the requested notification', () => {
    const first = showNotification('First', 'alert', 0);
    showNotification('Second', 'information', 1500);

    expect(toast.getToasts()).toMatchObject([
      { title: 'First', duration: Infinity },
      { title: 'Second', type: 'info', duration: 1500 }
    ]);

    first.close();

    expect(toast.getToasts()).toMatchObject([{ title: 'Second' }]);
  });
});
