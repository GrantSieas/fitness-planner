// Sends the reminders that have become due since the last run.
// This repository is public, so its logs are too: never print the setup, address or messages.
const fs = require('fs');
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MIN = 60000, LATE = 120 * MIN;

function due(setup, from, to) {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: setup.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const out = new Set();
  for (let t = (Math.floor(from / MIN) + 1) * MIN; t <= to; t += MIN) {
    const p = Object.fromEntries(fmt.formatToParts(t).map(x => [x.type, x.value]));
    const day = DAYS.indexOf(p.weekday), time = p.hour + ':' + p.minute;
    for (const r of setup.reminders) if (r.days.includes(day) && r.times.includes(time)) out.add(r.t);
  }
  return [...out];
}

async function main() {
  if (!process.env.REMINDER_SETUP) return console.log('Reminders are not set up yet.');
  let setup;
  try { setup = JSON.parse(process.env.REMINDER_SETUP); } catch (e) { throw new Error('REMINDER_SETUP is not a valid setup code. Copy it again from the app.'); }
  const now = Date.now();
  let last = now - LATE; // no earlier run recorded: include anything due in the last two hours
  try { last = Number(fs.readFileSync('state/last', 'utf8')) || last; } catch (e) {}
  const messages = process.env.TEST === 'true' ? ['Test reminder. Notifications are working!'] : due(setup, Math.max(last, now - LATE), now);
  if (messages.length) {
    const webpush = require('web-push');
    webpush.setVapidDetails('https://github.com/' + process.env.GITHUB_REPOSITORY, setup.vapid.publicKey, setup.vapid.privateKey);
    for (const body of messages) {
      try {
        await webpush.sendNotification(setup.sub, JSON.stringify({ title: 'Fitness Maxing', body }), { TTL: 3600, urgency: 'high' });
      } catch (e) {
        throw new Error('Sending failed (status ' + (e.statusCode || 'unknown') + '). Turn reminders off and on in the app, then update the secret.');
      }
    }
  }
  console.log('Sent ' + messages.length + ' reminder(s).');
  // Host name only (which company's push service), never the private address.
  if (messages.length) console.log('Push service: ' + new URL(setup.sub.endpoint).hostname);
  if (process.env.TEST !== 'true') { fs.mkdirSync('state', { recursive: true }); fs.writeFileSync('state/last', String(now)); }
}

module.exports = { due };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
