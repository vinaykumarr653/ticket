import { Settings as SettingsIcon, Sparkles, Clock, Users, Bell, Save, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [saving, setSaving] = useState(false);

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Settings saved successfully!');
    }, 1000);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
          <SettingsIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-500 text-sm">Configure your AI Copilot preferences</p>
        </div>
      </div>

      {/* AI Configuration */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">AI Configuration</h2>
            <p className="text-sm text-slate-500">AI model and behavior settings</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">AI Model</label>
            <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50">
              <option>GPT-4 Enterprise</option>
              <option>GPT-4 Turbo</option>
              <option>Claude 3 Opus</option>
              <option>Claude 3 Sonnet</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">Select the AI model for ticket analysis</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Confidence Threshold</label>
            <input
              type="number"
              defaultValue={85}
              min={0}
              max={100}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
            <p className="text-xs text-slate-500 mt-1">Minimum confidence score for auto-classification</p>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <div>
              <p className="text-sm font-medium text-white">Auto-assign tickets</p>
              <p className="text-xs text-slate-500">Automatically assign tickets to teams based on AI recommendation</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <div>
              <p className="text-sm font-medium text-white">Auto-response</p>
              <p className="text-xs text-slate-500">Generate AI responses automatically for tickets</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <div>
              <p className="text-sm font-medium text-white">Duplicate detection</p>
              <p className="text-xs text-slate-500">Check for duplicate tickets before creation</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>
        </div>
      </div>

      {/* SLA Rules */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Clock className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">SLA Rules</h2>
            <p className="text-sm text-slate-500">Service Level Agreement configurations</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { priority: 'P1 Critical', label: 'Critical', time: '1 hour', color: 'red' },
            { priority: 'P2 High', label: 'High', time: '4 hours', color: 'orange' },
            { priority: 'P3 Medium', label: 'Medium', time: '24 hours', color: 'blue' },
            { priority: 'P4 Low', label: 'Low', time: '48 hours', color: 'emerald' },
          ].map((item) => (
            <div
              key={item.priority}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border bg-${item.color}-500/10 text-${item.color}-400 border-${item.color}-500/20`}
                >
                  {item.priority}
                </span>
                <span className="text-sm text-white">{item.label} priority SLA</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  defaultValue={item.time}
                  className="w-24 px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
                <span className="text-sm text-slate-400">timeout</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Management */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Team Management</h2>
              <p className="text-sm text-slate-500">Manage support teams and assignments</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/20 transition-all">
            Add Team
          </button>
        </div>

        <div className="space-y-3">
          {[
            'Development Team',
            'Infrastructure Team',
            'Database Team',
            'Identity & Access Team',
            'Support Team',
          ].map((team) => (
            <div
              key={team}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{team}</p>
                  <p className="text-xs text-slate-500">Active team</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 text-sm text-slate-400 hover:text-white transition-colors">
                  Edit
                </button>
                <button className="px-3 py-1.5 text-sm text-slate-400 hover:text-white transition-colors">
                  Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Bell className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
            <p className="text-sm text-slate-500">Configure alert and notification settings</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: 'SLA breach alerts', desc: 'Notify when tickets approach SLA breach' },
            { label: 'Critical priority tickets', desc: 'Notify when P1 tickets are created' },
            { label: 'Team assignment', desc: 'Notify when tickets are assigned to your team' },
            { label: 'Ticket updates', desc: 'Notify on status changes for assigned tickets' },
            { label: 'AI analysis complete', desc: 'Notify when AI finishes analyzing a ticket' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
            >
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all disabled:opacity-50"
        >
          {saving ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Settings
            </>
          )}
        </button>
      </div>
    </div>
  );
}
