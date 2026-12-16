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

/**
 * Shows a notification and returns a handle for dismissing it.
 *
 * @param message Notification message
 * @param type Notification type
 * @param timeout Time in milliseconds before dismissal, or zero to keep the notification open
 */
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

/**
 * Shows the success notification.
 *
 * @static
 * @param message Success message
 * @returns notification
 */
export function showSuccessNotification(message: string) {
  return showNotification(message, SUCCESS_TYPE, 3000);
}

/**
 * Shows the error notification.
 *
 * @static
 * @param message Error message
 * @returns notification
 */
export function showErrorNotification(message: string) {
  return showNotification(message, ERROR_TYPE);
}

/**
 * Shows the warning notification.
 *
 * @static
 * @param message Warning message
 * @returns notification
 */
export function showWarningNotification(message: string) {
  return showNotification(message, WARNING_TYPE);
}

/**
 * Shows the info notification.
 *
 * @static
 * @param message Info message
 * @returns notification
 */
export function showInfoNotification(message: string) {
  return showNotification(message, INFO_TYPE);
}

/**
 * Shows the default error notification.
 *
 * @static
 * @returns notification
 */
export function showDefaultErrorNotification() {
  return showErrorNotification('Trenutno nije moguće dohvatiti podatke. Osvježite stranicu da biste pokušali ponovno.');
}
