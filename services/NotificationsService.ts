import { toast } from 'sonner';

export const SUCCESS_TYPE = 'success';
export const ERROR_TYPE = 'error';
export const WARNING_TYPE = 'warning';
export const INFO_TYPE = 'info';

const notifications = {
  [SUCCESS_TYPE]: toast.success,
  [ERROR_TYPE]: toast.error,
  [WARNING_TYPE]: toast.warning,
  [INFO_TYPE]: toast.info,
  information: toast.info,
  alert: toast.message
};

/** A timeout of zero keeps the toast visible until dismissed. */
export function showNotification(message: string, type: keyof typeof notifications, timeout: number = 0) {
  const id = notifications[type](message, {
    duration: timeout > 0 ? timeout : Infinity,
    className: 'notification',
    closeButton: true
  });

  return {
    close() {
      toast.dismiss(id);
    }
  };
}

export function showSuccessNotification(message: string) {
  return showNotification(message, SUCCESS_TYPE, 3000);
}

export function showErrorNotification(message: string) {
  return showNotification(message, ERROR_TYPE);
}

export function showWarningNotification(message: string) {
  return showNotification(message, WARNING_TYPE);
}

export function showInfoNotification(message: string) {
  return showNotification(message, INFO_TYPE);
}

export function showDefaultErrorNotification() {
  return showErrorNotification('Trenutno nije moguće dohvatiti podatke. Osvježite stranicu da biste pokušali ponovno.');
}
