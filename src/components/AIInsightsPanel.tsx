import { CheckCircle, RefreshCw, Send, AlertTriangle, Sparkles, Clock, Users, Tag, Shield } from 'lucide-react';

interface AIInsightsPanelProps {
  insights: {
    category: string;
    priority: number;
    priorityLabel: string;
    team: string;
    sla: string;
    confidence: number;
    rootCauseSummary: string;
    aiResponse: string;
    duplicate?: {
      ticket_number: string;
      title: string;
      similarity: number;
    } | null;
  };
  onSave: () => void;
  onRegenerate: () => void;
  saving: boolean;
}

export function AIInsightsPanel({ insights, onSave, onRegenerate, saving }: AIInsightsPanelProps) {
  function getPriorityColor(priority: number) {
    const colors = {
      1: 'bg-red-500/10 text-red-400 border-red-500/20',
      2: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      3: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      4: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    };
    return colors[priority as keyof typeof colors];
  }

  function getSLAColor(sla: string) {
    const colors = {
      within_sla: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      near_breach: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      breached: 'bg-red-500/10 text-red-400 border-red-500/20',
    };
    return colors[sla as keyof typeof colors];
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Duplicate Detection Warning */}
      {insights.duplicate && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 flex items-start gap-4">
          <div className="p-2 bg-amber-500/20 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-amber-400 mb-2">Potential Duplicate Detected</h3>
            <p className="text-sm text-slate-300 mb-3">AI Copilot detected a similar existing ticket</p>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Ticket {insights.duplicate.ticket_number}</p>
                <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full font-medium">
                  {insights.duplicate.similarity}% Similar
                </span>
              </div>
              <p className="text-sm text-white font-medium">{insights.duplicate.title}</p>
            </div>
            <button className="mt-3 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
              View Original Ticket →
            </button>
          </div>
        </div>
      )}

      {/* AI Insights Header */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">AI Copilot Insights</h2>
            <p className="text-sm text-slate-400">Automated analysis and recommendations</p>
          </div>
        </div>

        {/* Insight Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Category */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">Category</p>
            </div>
            <p className="text-sm text-white font-semibold">{insights.category}</p>
          </div>

          {/* Priority */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">Suggested Priority</p>
            </div>
            <span
              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(
                insights.priority
              )}`}
            >
              {insights.priorityLabel}
            </span>
          </div>

          {/* Team */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">Suggested Team</p>
            </div>
            <p className="text-sm text-white font-semibold">{insights.team}</p>
          </div>

          {/* SLA Status */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">SLA Status</p>
            </div>
            <span
              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getSLAColor(
                insights.sla
              )}`}
            >
              {insights.sla === 'within_sla' ? 'Within SLA' : insights.sla === 'near_breach' ? 'Near Breach' : 'Breached'}
            </span>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">Confidence Score</p>
            </div>
            <p className="text-2xl font-bold text-cyan-400">{insights.confidence}%</p>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all"
              style={{ width: `${insights.confidence}%` }}
            />
          </div>
        </div>

        {/* Root Cause Summary */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-5 mb-6">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Root Cause Summary
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{insights.rootCauseSummary}</p>
        </div>

        {/* AI Generated Response */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Send className="w-4 h-4 text-cyan-400" />
            AI Generated First Response
          </h3>
          <textarea
            defaultValue={insights.aiResponse}
            rows={8}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
          />
          <p className="text-xs text-slate-500 mt-2 italic">
            This response can be edited before sending to the customer
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-medium text-sm transition-all">
          <CheckCircle className="w-4 h-4" />
          Approve Response
        </button>
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-lg font-medium text-sm transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </button>
        <button
          onClick={onSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg font-medium text-sm transition-all disabled:opacity-50"
        >
          {saving ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              Save Ticket
            </>
          )}
        </button>
      </div>
    </div>
  );
}
