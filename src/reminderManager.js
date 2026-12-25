// Reminder State Manager for AI form feedback.
// States:
//   NORMAL              -> no issues detected
//   ERROR_DETECTED      -> new issue confirmed, floating toast ready to show
//   REMINDER_SHOWN      -> floating toast is currently visible (shown once)
//   PERSISTENT_REMINDER -> issue persists; toast dismissed, only corner icon stays
//   COACH_PANEL_OPEN    -> user opened the AI Coach Panel
//   CORRECTED           -> user fixed the issue
//
// Rules:
//  - A given issue code shows its floating toast ONLY ONCE per continuous error cycle.
//  - While the error continues, no repeated toasts (transitions to PERSISTENT_REMINDER).
//  - Debounces single-frame glitches (`debounceMs`) before alarming.
//  - When the error clears -> CORRECTED (even if panel is open so user sees success!),
//    then transitions back to NORMAL after `correctedHoldMs`.
//  - If the error recurs after being corrected, a new toast is allowed.
//  - If a strictly more severe new issue appears, replace the active reminder and toast.
//  - Never warns when detection confidence is below `minConfidence`.

export const REMINDER_STATES = {
  NORMAL: 'NORMAL',
  ERROR_DETECTED: 'ERROR_DETECTED',
  REMINDER_SHOWN: 'REMINDER_SHOWN',
  PERSISTENT_REMINDER: 'PERSISTENT_REMINDER',
  COACH_PANEL_OPEN: 'COACH_PANEL_OPEN',
  CORRECTED: 'CORRECTED',
};

const SEVERITY = { error: 2, warning: 1 };
const DEFAULT_MIN_CONFIDENCE = 0.6;
const DEFAULT_DEBOUNCE_MS = 320;
const DEFAULT_TOAST_DURATION_MS = 3800;
const DEFAULT_CORRECTED_HOLD_MS = 2200;

export function createReminderManager(options = {}) {
  return {
    state: REMINDER_STATES.NORMAL,
    activeIssue: null,         // { code, severity, message }
    lastIssue: null,           // retained briefly when CORRECTED or while panel is open
    toast: null,               // { code, message, severity, shownAt, expiresAt } | null
    activeCycleCodes: new Set(),
    pendingIssue: null,        // { code, severity, message, since }
    panelOpen: false,
    correctedAt: 0,
    minConfidence: options.minConfidence ?? DEFAULT_MIN_CONFIDENCE,
    debounceMs: options.debounceMs ?? DEFAULT_DEBOUNCE_MS,
    toastDurationMs: options.toastDurationMs ?? DEFAULT_TOAST_DURATION_MS,
    correctedHoldMs: options.correctedHoldMs ?? DEFAULT_CORRECTED_HOLD_MS,
  };
}

/**
 * Feed one analysis frame into the manager.
 * Mutates `manager` in place for zero-allocation frame loops; returns `manager`.
 */
export function updateReminders(manager, { issues = [], confidence = 1, now = 0 }) {
  // Auto-expire visible toast after its duration -> PERSISTENT_REMINDER
  if (manager.toast && now >= manager.toast.expiresAt) {
    manager.toast = null;
    if (manager.state === REMINDER_STATES.REMINDER_SHOWN || manager.state === REMINDER_STATES.ERROR_DETECTED) {
      manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.PERSISTENT_REMINDER;
    }
  }

  // Never conclude or alert when AI lacks enough confidence.
  if (confidence < manager.minConfidence) {
    manager.pendingIssue = null;
    manager.toast = null;
    return manager;
  }

  const sorted = [...issues]
    .filter((item) => item && item.code)
    .sort((a, b) => (SEVERITY[b.severity] || 0) - (SEVERITY[a.severity] || 0));
  const currentCodes = new Set(sorted.map((item) => item.code));
  const topIssue = sorted[0] || null;

  // Pick the primary issue without thrashing between equal-severity issues.
  let primary = topIssue;
  if (
    manager.activeIssue
    && manager.activeCycleCodes.has(manager.activeIssue.code)
    && currentCodes.has(manager.activeIssue.code)
  ) {
    const stillActive = sorted.find((item) => item.code === manager.activeIssue.code);
    if (
      topIssue
      && (SEVERITY[topIssue.severity] || 0) > (SEVERITY[stillActive.severity] || 0)
      && !manager.activeCycleCodes.has(topIssue.code)
    ) {
      primary = topIssue;
    } else {
      primary = stillActive;
    }
  }

  // Clear expired active codes that disappeared so future recurrences can notify cleanly.
  if (!primary) {
    manager.pendingIssue = null;
    if (manager.activeIssue) {
      manager.lastIssue = { ...manager.activeIssue };
      manager.activeIssue = null;
      manager.activeCycleCodes = new Set();
      manager.toast = null;
      manager.correctedAt = now;
      manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.CORRECTED;
      return manager;
    }
    if (
      manager.state === REMINDER_STATES.CORRECTED
      && now - manager.correctedAt >= manager.correctedHoldMs
    ) {
      manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.NORMAL;
      manager.lastIssue = null;
    }
    return manager;
  }

  // Remove any old codes that have been resolved while another persists.
  for (const code of manager.activeCycleCodes) {
    if (!currentCodes.has(code)) {
      manager.activeCycleCodes.delete(code);
    }
  }

  const isNewCycle = !manager.activeCycleCodes.has(primary.code);

  if (isNewCycle) {
    // Debounce transient glitches before triggering a reminder.
    if (manager.debounceMs > 0) {
      if (!manager.pendingIssue || manager.pendingIssue.code !== primary.code) {
        manager.pendingIssue = { ...primary, since: now };
        return manager;
      }
      if (now - manager.pendingIssue.since < manager.debounceMs) {
        return manager;
      }
    }
    // Confirmed new issue cycle -> toast ONCE!
    manager.pendingIssue = null;
    manager.activeCycleCodes.add(primary.code);
    manager.activeIssue = { ...primary };
    manager.lastIssue = { ...primary };
    manager.correctedAt = 0;
    manager.toast = {
      code: primary.code,
      message: primary.message,
      severity: primary.severity,
      shownAt: now,
      expiresAt: now + manager.toastDurationMs,
    };
    manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.ERROR_DETECTED;
    return manager;
  }

  // Same error continuing: never create duplicate toasts.
  manager.pendingIssue = null;
  manager.activeIssue = { ...primary };
  manager.lastIssue = { ...primary };
  if (manager.state === REMINDER_STATES.ERROR_DETECTED) {
    manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.REMINDER_SHOWN;
  } else if (manager.state === REMINDER_STATES.CORRECTED || manager.state === REMINDER_STATES.NORMAL) {
    manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.PERSISTENT_REMINDER;
  }
  return manager;
}

/** Acknowledge that the toast has been displayed (prevents re-entering ERROR_DETECTED). */
export function acknowledgeToast(manager) {
  if (manager.state === REMINDER_STATES.ERROR_DETECTED) {
    manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.REMINDER_SHOWN;
  }
}

/** Dismiss visible toast immediately and keep persistent corner reminder icon. */
export function dismissToast(manager) {
  manager.toast = null;
  if (manager.activeIssue) {
    manager.state = manager.panelOpen ? REMINDER_STATES.COACH_PANEL_OPEN : REMINDER_STATES.PERSISTENT_REMINDER;
  } else if (!manager.panelOpen) {
    manager.state = REMINDER_STATES.NORMAL;
  }
}

/** Toggle the AI Coach Panel without losing active error tracking. */
export function setCoachPanel(manager, open) {
  manager.panelOpen = Boolean(open);
  if (open) {
    manager.toast = null;
    manager.state = REMINDER_STATES.COACH_PANEL_OPEN;
  } else if (manager.activeIssue) {
    manager.state = REMINDER_STATES.PERSISTENT_REMINDER;
  } else if (manager.correctedAt > 0 && manager.lastIssue) {
    manager.state = REMINDER_STATES.CORRECTED;
  } else {
    manager.state = REMINDER_STATES.NORMAL;
  }
  return manager;
}

/** True while an issue still needs correction (drives corner reminder icon). */
export function hasActiveIssue(manager) {
  return Boolean(manager.activeIssue);
}

/** Snapshot object safe to pass into React state. */
export function getReminderSnapshot(manager) {
  return {
    state: manager.state,
    activeIssue: manager.activeIssue ? { ...manager.activeIssue } : null,
    displayIssue: manager.activeIssue
      ? { ...manager.activeIssue }
      : manager.lastIssue
        ? { ...manager.lastIssue }
        : null,
    toast: manager.toast ? { ...manager.toast } : null,
    panelOpen: manager.panelOpen,
    corrected: !manager.activeIssue && Boolean(manager.lastIssue),
    hasIssue: hasActiveIssue(manager),
  };
}
