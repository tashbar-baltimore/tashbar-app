/* Royal Journey, lane B: THE MICROPHONE'S PLACE IN LEARNING (a model; D owns the real consent and mic screens, from 1.0 consent.js).
   Here only: what learning does in each mic state. It NEVER records, never reads audio, never scores: the grown-up's Right / Not yet
   is the only spoken evidence in every state. Tests drive it with a synthetic device only.
   states: 'ready' (permission given, device on) | 'declined' (the guardian said no to recording: adult-scored mode, teaching goes on)
           | 'denied' (the browser blocked the mic) | 'unplugged' (no device, or it went off mid-lesson)
   For 'denied' and 'unplugged' the lesson pauses on a plain recovery card; Try again returns to the SAME step. 'declined' never pauses. */
(function(root){
'use strict';
const LINES = {
  ready: '',
  declined: 'No recording. The grown-up listens and taps Right or Not yet.',
  denied: 'The microphone is blocked. A grown-up can allow it in the browser, then tap Try again. Or keep going with no recording.',
  unplugged: 'The microphone went off. Plug it in or turn it on, then tap Try again. Or keep going with no recording.'
};
/* device: {present, permission: 'granted'|'denied'|'prompt'}; consent: {record: true|false} */
function stateOf(device, consent){ if(consent && consent.record === false) return 'declined'; if(!device || !device.present) return 'unplugged';
  return device.permission === 'denied' ? 'denied' : device.permission === 'granted' ? 'ready' : 'denied'; }
function pauses(state){ return state === 'denied' || state === 'unplugged'; }
/* keep going with no recording: same as declined for this session only (no upload, adult-scored) */
function adultOnly(state){ return state === 'declined' || state === 'adult'; }
const recording = state => state === 'ready';   // a badge only; nothing here captures sound
const API = {LINES, stateOf, pauses, adultOnly, recording};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalMic = API;
})(typeof self !== 'undefined' ? self : this);
