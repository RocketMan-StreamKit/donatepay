/** Localized string used in `status.Update({ message })`. */
export type StatusReason = { en: string; ru: string; uk: string };

/**
 * Localized status-bar reasons for the DonatePay addon (hover of the status icon).
 * Must never contain tokens, secrets or stack traces.
 */
export const STATUS_REASONS = {
  /** API key is not set. */
  notConfigured: {
    en: 'Not authorized. Enter the API key in the addon settings',
    ru: 'Не авторизован. Укажите API-ключ в настройках аддона',
    uk: 'Не авторизовано. Вкажіть API-ключ у налаштуваннях аддона',
  },
  /** DonatePay rejected the API key. */
  keyRejected: {
    en: 'DonatePay rejected the API key. Check it in the addon settings',
    ru: 'DonatePay отклонил API-ключ. Проверьте его в настройках аддона',
    uk: 'DonatePay відхилив API-ключ. Перевірте його в налаштуваннях аддона',
  },
  /** Recoverable connection failure. */
  connectFailed: {
    en: 'Could not connect to DonatePay. Check your network; retrying automatically',
    ru: 'Не удалось подключиться к DonatePay. Проверьте сеть; повторим автоматически',
    uk: 'Не вдалося підключитися до DonatePay. Перевірте мережу; повторимо автоматично',
  },
} satisfies Record<string, StatusReason>;
