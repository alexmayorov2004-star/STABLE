// Отдельный файл конфигурации для подключения к Google Cloud DB (через Google Apps Script).
// Загрузите его в репозиторий GitHub рядом с index.html.

window.STABLE_CLOUD_CONFIG = {
  GAS_URL: "https://script.google.com/macros/s/AKfycbzNXFvP3BZgDavVTMIL71DL2GPigUtSu1EEmlR8kt1P_VYgPmVbnBCfJGRGGWRbTRHgoA/exec",
  AUTO_SYNC_MS: 10000,
  AUTH_CODES: {
    // Уровень 0: Рядовой пользователь (видит только свои карточки, без ГМ-панели)
    "STABLE-01": { level: 0, label: "Житель Стойла (Ур. 0)" },
    "STABLE-02": { level: 0, label: "Житель Стойла #2 (Ур. 0)" },
    // Уровень 1: Админ / Гейм-мастер (видит все карточки + ГМ-панель и трекеры сцен)
    "GM-ADMIN-3000": { level: 1, label: "Админ / ГМ (Ур. 1)" },
    // Уровень 2: Создатель (полный доступ ко всем карточкам, ГМ-панели и управлению доступом)
    "OVERMARE-CREATOR": { level: 2, label: "Создатель (Ур. 2)" }
  }
};
