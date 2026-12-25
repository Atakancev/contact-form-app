'use client';

import { useState, type FormEvent } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';

const input = 'mt-1 w-full rounded-lg border border-white/10 bg-[#1a1a1a] px-4 py-3 text-base text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500';
const MAIL = 'info@ck-labs.de';

export default function WithdrawalForm() {
  const [form, setForm] = useState({ name: '', email: '', contract: '' });
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ at: string; confirmed: boolean } | null>(null);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!token) return setError(`Bitte warte kurz auf die Sicherheitsprüfung. Oder schreib an ${MAIL}. / Please wait for the security check, or email ${MAIL}.`);
    setBusy(true);
    try {
      const res = await fetch('/api/widerruf', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, turnstileToken: token }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setDone(data);
      else if (data.code === 'fields') setError('Bitte prüfe Name, E-Mail und Vertrag. / Please check your name, email and contract.');
      else setError(`Das hat nicht geklappt; dein Widerruf ist noch nicht bei uns. Bitte schick ihn an ${MAIL}. / This did not work and we have not received your withdrawal. Please email it to ${MAIL}.`);
    } catch {
      setError(`Keine Verbindung; dein Widerruf ist noch nicht bei uns. Versuch es erneut oder schreib an ${MAIL}. / No connection, and we have not received your withdrawal. Try again or email ${MAIL}.`);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div role="status" className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-5">
        <p className="font-semibold text-white">Dein Widerruf ist eingegangen. / We have received your withdrawal.</p>
        <p className="mt-2 text-sm">Eingang / Received: {done.at}</p>
        <p className="mt-2 text-sm">
          {done.confirmed
            ? `Die Bestätigung ging an ${form.email}. / The confirmation was sent to ${form.email}.`
            : `Die Bestätigung per E-Mail konnten wir nicht senden. Mach bitte einen Screenshot und schreib an ${MAIL}. / We could not send the confirmation email. Please take a screenshot and email ${MAIL}.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm">Name<input required maxLength={200} autoComplete="name" value={form.name} onChange={set('name')} className={input} /></label>
      <label className="block text-sm">E-Mail für die Bestätigung / Email for the confirmation<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={set('email')} className={input} /></label>
      <label className="block text-sm">
        Welchen Vertrag widerrufst du? / Which contract?
        <textarea required rows={3} maxLength={1000} value={form.contract} onChange={set('contract')} className={`${input} resize-none`} placeholder="App, Kauf, Datum, Bestellnummer / App, purchase, date, order number" />
      </label>
      <p className="text-sm text-zinc-400">
        Hiermit widerrufe ich den genannten Vertrag. / I hereby withdraw from the contract named above.{' '}
        <a href="/datenschutz#widerruf" className="text-indigo-400 underline underline-offset-4">Datenschutz / Privacy</a>
      </p>
      <Turnstile siteKey="0x4AAAAAACxrQEHugGkQcOI6" onSuccess={setToken} onExpire={() => setToken('')} />
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60">
        {busy ? 'Wird gesendet … / Sending …' : 'Widerruf bestätigen / Confirm withdrawal'}
      </button>
    </form>
  );
}
