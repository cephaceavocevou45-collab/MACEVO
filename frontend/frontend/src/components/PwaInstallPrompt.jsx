import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const DISMISSED_KEY = "macevo-install-prompt-dismissed";
const DISMISSAL_PERIOD = 7 * 24 * 60 * 60 * 1000;

function isRunningStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
}

function isAppleMobileDevice() {
  return /iPhone|iPad|iPod/i.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
}

function wasDismissed() {
  try {
    const dismissedAt = Number(window.localStorage.getItem(DISMISSED_KEY));
    return Number.isFinite(dismissedAt) && Date.now() - dismissedAt < DISMISSAL_PERIOD;
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    window.localStorage.setItem(DISMISSED_KEY, String(Date.now()));
  } catch {
    // The prompt still closes for this visit when storage is unavailable.
  }
}

export default function PwaInstallPrompt() {
  const { t } = useTranslation();
  const [installPrompt, setInstallPrompt] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showAppleInstructions, setShowAppleInstructions] = useState(false);
  const appleDevice = isAppleMobileDevice();

  useEffect(() => {
    if (isRunningStandalone() || wasDismissed()) return undefined;

    let showTimer;
    const onBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
      setVisible(true);
    };
    const onAppInstalled = () => {
      setVisible(false);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);

    if (appleDevice) {
      showTimer = window.setTimeout(() => setVisible(true), 1800);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      window.clearTimeout(showTimer);
    };
  }, [appleDevice]);

  const dismiss = () => {
    rememberDismissal();
    setVisible(false);
  };

  const install = async () => {
    if (appleDevice || !installPrompt) {
      setShowAppleInstructions(true);
      return;
    }

    const prompt = installPrompt;
    setInstallPrompt(null);
    await prompt.prompt();
    await prompt.userChoice;
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={t("pwaInstall.title")}
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-md rounded-2xl border border-violet-100 bg-white p-4 text-slate-800 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[min(24rem,calc(100vw-2.5rem))]"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      role="region"
    >
      <div className="flex items-start gap-3">
        <img
          src="/icons/macevo-192.png"
          alt=""
          className="h-11 w-11 shrink-0 rounded-xl"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold">{t("pwaInstall.title")}</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {showAppleInstructions
              ? t("pwaInstall.appleInstructions")
              : t("pwaInstall.description")}
          </p>
          {showAppleInstructions && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-900 dark:bg-violet-950 dark:text-violet-100">
              <Share size={16} aria-hidden="true" />
              <span>{t("pwaInstall.appleSteps")}</span>
            </div>
          )}
          <div className="mt-3 flex items-center gap-2">
            {!showAppleInstructions && (
              <button
                type="button"
                onClick={install}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                {appleDevice ? <Share size={16} /> : <Download size={16} />}
                {appleDevice ? t("pwaInstall.howToInstall") : t("pwaInstall.install")}
              </button>
            )}
            {showAppleInstructions && (
              <button
                type="button"
                onClick={dismiss}
                className="min-h-10 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                {t("pwaInstall.gotIt")}
              </button>
            )}
            {!showAppleInstructions && (
              <button
                type="button"
                onClick={dismiss}
                className="min-h-10 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t("pwaInstall.later")}
              </button>
            )}
          </div>
        </div>
        <button
          type="button"
          aria-label={t("pwaInstall.close")}
          onClick={dismiss}
          className="-mr-1 -mt-1 rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-600 dark:hover:bg-slate-800"
        >
          <X size={18} />
        </button>
      </div>
    </aside>
  );
}
