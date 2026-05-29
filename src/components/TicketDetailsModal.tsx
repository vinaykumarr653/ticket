import { useState } from 'react';
import {
  X,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Send,
  UserPlus,
  ArrowUpRight,
  CheckCircle,
  Sparkles,
  Calendar,
  Mail,
  Building,
} from 'lucide-react';
import { api } from '../lib/api';
import { Ticket, Team, Priority, SLAStatus } from '../types';

interface TicketDetailsModalProps {
  ticket: Ticket;
  teams: Team[];
  onClose: () => void;
  onUpdate: () => void;
}

export function TicketDetailsModal({ ticket, teams, onClose, onUpdate }: TicketDetailsModalProps) {
  const [aiResponse, setAiResponse] = useState(ticket.ai_response || '');
  const [resolutionNotes, setResolutionNotes] = useState(ticket.resolution_notes || '');
  const [selectedPriority, setSelectedPriority] = useState<Priority>(ticket.priority);
  const [selectedTeamId, setSelectedTeamId] = useState<string>(ticket.team_id || '');
  const [saving, setSaving] = useState(false);

  async function handleApproveAndSend() {
    setSaving(true);
    try {
      await api.updateTicket(ticket.id, {
        status: 'in_progress',
        aiResponse,
      });
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error updating ticket:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleReassignTeam() {
    setSaving(true);
    try {
      await api.updateTicketTeam(ticket.id, selectedTeamId);
      onUpdate();
    } catch (error) {
      console.error('Error reassigning team:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleEscalatePriority() {
    setSaving(true);
    try {
      const newPriority = Math.max(1, selectedPriority - 1) as Priority;
      await api.updateTicket(ticket.id, { priority: newPriority });
      setSelectedPriority(newPriority);
      onUpdate();
    } catch (error) {
      console.error('Error escalating priority:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleMarkResolved() {
    setSaving(true);
    try {
      await api.updateTicket(ticket.id, {
        status: 'resolved',
        resolutionNotes,
      });
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error marking resolved:', error);
    } finally {
      setSaving(false);
    }
  }

  function getPriorityColor(priority: Priority) {
    const colors = {
      1: 'bg-red-500/10 text-red-400 border-red-500/20',
      2: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      3: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      4: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    };
    return colors[priority];
  }

  function getSLAColor(sla: SLAStatus) {
    const colors = {
      within_sla: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      near_breach: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      breached: 'bg-red-500/10 text-red-400 border-red-500/20',
    };
    return colors[sla];
  }

  function getTimeSinceCreated() {
    const diff = Date.now() - new Date(ticket.created_at).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ${hours % 24}h ago`;
    }
    return `${hours}h ${minutes}m ago`;
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-end">
      <div className="w-full max-w-3xl h-full bg-slate-900 border-l border-slate-800 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-6 py-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-cyan-500/10 rounded-lg">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-mono">{ticket.ticket_number}</p>
                <h2 className="text-lg font-semibold text-white">{ticket.title}</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Ticket Information */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-cyan-400" />
              Ticket Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Customer Name</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                    {ticket.customer_name?.charAt(0) || '?'}
                  </div>
                  <p className="text-sm text-white">{ticket.customer_name || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Customer Email</p>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <p className="text-sm text-white">{ticket.customer_email || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Department</p>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-slate-500" />
                  <p className="text-sm text-white">{ticket.department || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Created</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <p className="text-sm text-white">{getTimeSinceCreated()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Description</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{ticket.description || 'No description provided.'}</p>
          </div>

          {/* Classification Details */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-2">Category</p>
              <p className="text-sm text-white font-medium">{ticket.category?.name || 'Unclassified'}</p>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-2">Priority</p>
              <div>
                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${getPriorityColor(selectedPriority)}`}>
                  P{selectedPriority} {selectedPriority === 1 ? 'Critical' : selectedPriority === 2 ? 'High' : selectedPriority === 3 ? 'Medium' : 'Low'}
                </span>
              </div>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-2">Assigned Team</p>
              <p className="text-sm text-white font-medium">{ticket.team?.name || 'Unassigned'}</p>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-2">Confidence Score</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                    style={{ width: `${ticket.confidence_score || 0}%` }}
                  />
                </div>
                <span className="text-sm text-white font-medium">{ticket.confidence_score}%</span>
              </div>
            </div>
          </div>

          {/* SLA Status */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              SLA Status
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <span className={`inline-flex px-3 py-1.5 rounded-full text-sm font-medium border ${getSLAColor(ticket.sla_status)}`}>
                  {ticket.sla_status === 'within_sla' ? 'Within SLA' : ticket.sla_status === 'near_breach' ? 'Near Breach' : 'Breached'}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Time Remaining</p>
                <p className="text-lg font-semibold text-white">
                  {ticket.sla_status === 'breached' ? 'Overdue' : ticket.sla_status === 'near_breach' ? '< 2 hours' : '< 24 hours'}
                </p>
              </div>
            </div>
          </div>

          {/* Root Cause */}
          {ticket.root_cause_summary && (
            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI Root Cause Analysis
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{ticket.root_cause_summary}</p>
            </div>
          )}

          {/* AI First Response */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI Generated First Response
            </h3>
            <textarea
              value={aiResponse}
              onChange={(e) => setAiResponse(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
              placeholder="AI-generated response will appear here..."
            />
          </div>

          {/* Resolution Notes */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Resolution Notes
            </h3>
            <textarea
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
              placeholder="Add resolution notes..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleApproveAndSend}
              disabled={saving || ticket.status === 'resolved'}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              Approve & Send
            </button>
            <button
              onClick={handleReassignTeam}
              disabled={saving || !selectedTeamId}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-lg font-medium text-sm transition-all disabled:opacity-50"
            >
              <UserPlus className="w-4 h-4" />
              Reassign Team
            </button>
            <button
              onClick={handleEscalatePriority}
              disabled={saving || selectedPriority === 1}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-orange-500/30 text-orange-400 rounded-lg font-medium text-sm transition-all disabled:opacity-50"
            >
              <ArrowUpRight className="w-4 h-4" />
              Escalate Priority
            </button>
            <button
              onClick={handleMarkResolved}
              disabled={saving || ticket.status === 'resolved'}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg font-medium text-sm transition-all disabled:opacity-50"
            >
              <CheckCircle className="w-4 h-4" />
              Mark Resolved
            </button>
          </div>

          {/* Team Selection */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Reassign to Team</h3>
            <select
              value={selectedTeamId}
              onChange={(e) => setSelectedTeamId(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            >
              <option value="">Select a team...</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
