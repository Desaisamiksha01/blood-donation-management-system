(function () {
  const STORAGE_KEY = 'bloodconnect_api_base';
  const ANDROID_PHONE_DEFAULT_BASE = 'http://10.186.12.15:3002';
  const EMULATOR_DEFAULT_BASE = 'http://10.0.2.2:3002';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('apiBase');
  const fromStorage = window.localStorage.getItem(STORAGE_KEY);
  const isHttpPage = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const isAndroidWebView = /Android/i.test(navigator.userAgent || '');
  const isLocalCapacitorHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  function normalizeBase(value) {
    return String(value || '').trim().replace(/\/+$/, '');
  }

  function isBadPhoneBase(value) {
    const normalized = normalizeBase(value);
    return (
      !normalized ||
      normalized === 'http://localhost:3002' ||
      normalized === 'http://127.0.0.1:3002' ||
      normalized === EMULATOR_DEFAULT_BASE
    );
  }

  function inferDefaultBase() {
    if (isAndroidWebView && isLocalCapacitorHost) {
      return ANDROID_PHONE_DEFAULT_BASE;
    }

    if (isHttpPage) {
      const host = window.location.hostname || 'localhost';
      return normalizeBase(window.location.origin.replace(window.location.host, host + ':3002'));
    }

    if (isAndroidWebView) {
      return EMULATOR_DEFAULT_BASE;
    }

    return 'http://localhost:3002';
  }

  function persistBase(base) {
    const normalized = normalizeBase(base);
    if (!normalized) return;
    window.localStorage.setItem(STORAGE_KEY, normalized);
  }

  let resolvedBase = normalizeBase(fromQuery || fromStorage || inferDefaultBase());

  if (isAndroidWebView && isLocalCapacitorHost && isBadPhoneBase(fromStorage)) {
    resolvedBase = ANDROID_PHONE_DEFAULT_BASE;
    persistBase(resolvedBase);
  }

  if (fromQuery) persistBase(fromQuery);

  window.BloodConnectConfig = {
    API_BASE: resolvedBase,
    DEFAULT_PHONE_API_BASE: ANDROID_PHONE_DEFAULT_BASE,
    getApiBase: function () {
      return resolvedBase;
    },
    setApiBase: function (value) {
      persistBase(value);
      window.location.reload();
    }
  };
})();
