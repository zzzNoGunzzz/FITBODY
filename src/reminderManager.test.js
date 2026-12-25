import test from 'node:test';
import assert from 'node:assert/strict';
import {
  REMINDER_STATES,
  createReminderManager,
  updateReminders,
  acknowledgeToast,
  dismissToast,
  setCoachPanel,
  hasActiveIssue,
} from './reminderManager.js';

const HIPS_HIGH = { code: 'hips-high', severity: 'error', message: 'Bạn đang nâng hông quá cao.' };
const SHOULDER_WARN = { code: 'shoulder-elbow', severity: 'warning', message: 'Chỉnh vai thẳng khuỷu tay.' };

test('reminder manager debounces glitches and shows toast only once per error cycle', () => {
  const m = createReminderManager({ debounceMs: 300, toastDurationMs: 2000, correctedHoldMs: 1000 });
  assert.equal(m.state, REMINDER_STATES.NORMAL);

  // Brief glitch below debounce -> no alert.
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 0 });
  assert.equal(m.state, REMINDER_STATES.NORMAL);
  assert.equal(m.toast, null);

  // Confirmed after debounce -> ERROR_DETECTED with toast.
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 350 });
  assert.equal(m.state, REMINDER_STATES.ERROR_DETECTED);
  assert.equal(m.toast?.code, 'hips-high');
  assert.equal(hasActiveIssue(m), true);

  // Acknowledge toast -> REMINDER_SHOWN; continuing error does NOT re-toast.
  acknowledgeToast(m);
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 1000 });
  assert.equal(m.state, REMINDER_STATES.REMINDER_SHOWN);

  // Toast expires -> PERSISTENT_REMINDER (icon only, toast is null).
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 2600 });
  assert.equal(m.state, REMINDER_STATES.PERSISTENT_REMINDER);
  assert.equal(m.toast, null);
  assert.equal(hasActiveIssue(m), true);

  // Continues persisting -> still no repeated toast.
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 8000 });
  assert.equal(m.state, REMINDER_STATES.PERSISTENT_REMINDER);
  assert.equal(m.toast, null);
});

test('reminder manager updates to CORRECTED when fixed and allows a fresh toast if error recurs', () => {
  const m = createReminderManager({ debounceMs: 100, toastDurationMs: 1000, correctedHoldMs: 500 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 0 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 150 });
  assert.equal(m.toast?.code, 'hips-high');

  dismissToast(m);
  assert.equal(m.state, REMINDER_STATES.PERSISTENT_REMINDER);

  // User fixes posture -> CORRECTED.
  updateReminders(m, { issues: [], confidence: 0.9, now: 1000 });
  assert.equal(m.state, REMINDER_STATES.CORRECTED);
  assert.equal(hasActiveIssue(m), false);

  // After corrected hold -> NORMAL.
  updateReminders(m, { issues: [], confidence: 0.9, now: 1600 });
  assert.equal(m.state, REMINDER_STATES.NORMAL);

  // Same error returns in a NEW cycle -> allowed to toast again!
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 2000 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 2200 });
  assert.equal(m.state, REMINDER_STATES.ERROR_DETECTED);
  assert.equal(m.toast?.code, 'hips-high');
});

test('reminder manager suppresses warnings on low confidence and escalates severity', () => {
  const m = createReminderManager({ debounceMs: 100, minConfidence: 0.6 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.3, now: 0 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.3, now: 500 });
  assert.equal(m.state, REMINDER_STATES.NORMAL);
  assert.equal(m.toast, null);

  // Warning first, then higher-severity error replaces it.
  updateReminders(m, { issues: [SHOULDER_WARN], confidence: 0.9, now: 600 });
  updateReminders(m, { issues: [SHOULDER_WARN], confidence: 0.9, now: 750 });
  assert.equal(m.activeIssue?.code, 'shoulder-elbow');

  updateReminders(m, { issues: [SHOULDER_WARN, HIPS_HIGH], confidence: 0.9, now: 900 });
  updateReminders(m, { issues: [SHOULDER_WARN, HIPS_HIGH], confidence: 0.9, now: 1050 });
  assert.equal(m.activeIssue?.code, 'hips-high');
  assert.equal(m.toast?.code, 'hips-high');
});

test('coach panel reflects live correction state cleanly', () => {
  const m = createReminderManager({ debounceMs: 0 });
  updateReminders(m, { issues: [HIPS_HIGH], confidence: 0.9, now: 0 });
  setCoachPanel(m, true);
  assert.equal(m.state, REMINDER_STATES.COACH_PANEL_OPEN);
  assert.equal(hasActiveIssue(m), true);

  // User fixes posture while Coach Panel is open.
  updateReminders(m, { issues: [], confidence: 0.9, now: 500 });
  assert.equal(m.panelOpen, true);
  assert.equal(hasActiveIssue(m), false);
  assert.equal(m.lastIssue?.code, 'hips-high');

  setCoachPanel(m, false);
  assert.equal(m.state, REMINDER_STATES.CORRECTED);
});
