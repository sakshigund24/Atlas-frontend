export default function Settings() {
  return (
    <div className="glass-panel p-6 max-w-lg mx-auto">
      <h2 className="font-display text-lg font-semibold text-slate-100 mb-2">Settings</h2>
      <p className="text-sm text-slate-400">
        Backend URL, refresh intervals, and agent hyperparameters can be wired up here.
        Currently configured via <code className="text-neon-cyan">frontend/.env</code>{' '}
        (<code className="text-neon-cyan">VITE_API_URL</code>, <code className="text-neon-cyan">VITE_WS_URL</code>).
      </p>
    </div>
  )
}
