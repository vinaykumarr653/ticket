import { useState, useEffect, useMemo } from 'react';
import {
  Ticket,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { api } from '../lib/api';
import { Ticket as TicketType, Team, Category, Priority, SLAStatus, TicketStatus } from '../types';
import { TicketDetailsModal } from './TicketDetailsModal';

interface DashboardProps {
  onTicketUpdate: () => void;
}

type SortField = 'created_at' | 'priority' | 'confidence_score' | 'ticket_number';
type SortOrder = 'asc' | 'desc';

export function Dashboard({ onTicketUpdate }: DashboardProps) {
  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterPriority, setFilterPriority] = useState<string>('');
  const [filterTeam, setFilterTeam] = useState<string>('');
  const [filterSLA, setFilterSLA] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  // Sorting & Pagination
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [ticketsRes, teamsRes, categoriesRes] = await Promise.all([
        api.getTickets({ size: 1000, sort: 'createdAt', direction: 'desc' }),
        api.getTeams(),
        api.getCategories(),
      ]);

      setTickets(ticketsRes);
      setTeams(teamsRes);
      setCategories(categoriesRes);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  // KPI calculations
  const kpis = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === 'open').length;
    const inProgress = tickets.filter((t) => t.status === 'in_progress').length;
    const critical = tickets.filter((t) => t.priority === 1).length;
    const nearBreach = tickets.filter((t) => t.sla_status === 'near_breach').length;
    const breached = tickets.filter((t) => t.sla_status === 'breached').length;
    const resolved = tickets.filter((t) => t.status === 'resolved').length;

    return { total, open, inProgress, critical, nearBreach, breached, resolved };
  }, [tickets]);

  // Filtered and sorted tickets
  const filteredTickets = useMemo(() => {
    let result = tickets;

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(search) ||
          t.ticket_number.toLowerCase().includes(search) ||
          t.customer_name?.toLowerCase().includes(search) ||
          t.description?.toLowerCase().includes(search)
      );
    }

    if (filterCategory) {
      result = result.filter((t) => t.category?.name === filterCategory);
    }

    if (filterPriority) {
      result = result.filter((t) => t.priority === parseInt(filterPriority));
    }

    if (filterTeam) {
      result = result.filter((t) => t.team?.name === filterTeam);
    }

    if (filterSLA) {
      result = result.filter((t) => t.sla_status === filterSLA);
    }

    if (filterStatus) {
      result = result.filter((t) => t.status === filterStatus);
    }

    result.sort((a, b) => {
      let aVal: number | string = a[sortField] ?? '';
      let bVal: number | string = b[sortField] ?? '';

      if (sortField === 'created_at') {
        aVal = new Date(a.created_at).getTime();
        bVal = new Date(b.created_at).getTime();
      }

      if (sortOrder === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

    return result;
  }, [tickets, searchTerm, filterCategory, filterPriority, filterTeam, filterSLA, filterStatus, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }

  function getPriorityBadge(priority: Priority) {
    const config = {
      1: { label: 'P1 Critical', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
      2: { label: 'P2 High', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
      3: { label: 'P3 Medium', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
      4: { label: 'P4 Low', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    };
    return config[priority];
  }

  function getSLABadge(sla: SLAStatus) {
    const config = {
      within_sla: { label: 'Within SLA', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
      near_breach: { label: 'Near Breach', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
      breached: { label: 'Breached', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
    };
    return config[sla];
  }

  function getStatusBadge(status: TicketStatus) {
    const config = {
      open: { label: 'Open', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
      in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
      resolved: { label: 'Resolved', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    };
    return config[status];
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg">
              <Ticket className="w-5 h-5 text-cyan-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">{kpis.total}</p>
          <p className="text-sm text-slate-500">Total Tickets</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-xs text-slate-500">Active</div>
          </div>
          <p className="text-2xl font-bold text-white">{kpis.open}</p>
          <p className="text-sm text-slate-500">Open Tickets</p>
        </div>

        <div className="bg-slate-900 border border-red-500/20 rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <TrendingDown className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white">{kpis.critical}</p>
          <p className="text-sm text-slate-500">Critical (P1)</p>
        </div>

        <div className="bg-slate-900 border border-amber-500/20 rounded-xl p-5 hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-white">{kpis.nearBreach}</p>
          <p className="text-sm text-slate-500">Near SLA Breach</p>
        </div>

        <div className="bg-slate-900 border border-red-500/20 rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <TrendingDown className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white">{kpis.breached}</p>
          <p className="text-sm text-slate-500">Breached Tickets</p>
        </div>

        <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-5 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">{kpis.resolved}</p>
          <p className="text-sm text-slate-500">Resolved Tickets</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-sm"
              />
            </div>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-400 transition-all text-sm"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>

          {showFilters && (
            <>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                <option value="">All Priorities</option>
                <option value="1">P1 - Critical</option>
                <option value="2">P2 - High</option>
                <option value="3">P3 - Medium</option>
                <option value="4">P4 - Low</option>
              </select>

              <select
                value={filterTeam}
                onChange={(e) => setFilterTeam(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                <option value="">All Teams</option>
                {teams.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>

              <select
                value={filterSLA}
                onChange={(e) => setFilterSLA(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                <option value="">All SLA Status</option>
                <option value="within_sla">Within SLA</option>
                <option value="near_breach">Near Breach</option>
                <option value="breached">Breached</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                <option value="">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50">
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('ticket_number')}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
                  >
                    Ticket ID
                    {sortField === 'ticket_number' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('priority')}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
                  >
                    Priority
                    {sortField === 'priority' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Assigned Team
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  SLA Status
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('confidence_score')}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
                  >
                    Confidence
                    {sortField === 'confidence_score' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('created_at')}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
                  >
                    Created
                    {sortField === 'created_at' && (
                      sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {paginatedTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="hover:bg-slate-800/30 transition-colors cursor-pointer"
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <td className="px-6 py-4">
                    <span className="text-cyan-400 font-mono text-sm">{ticket.ticket_number}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-white font-mediummax-w-xs truncate">{ticket.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-400">{ticket.category?.name || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${
                        getPriorityBadge(ticket.priority).color
                      }`}
                    >
                      {getPriorityBadge(ticket.priority).label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-400">{ticket.team?.name || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${
                        getSLABadge(ticket.sla_status).color
                      }`}
                    >
                      {getSLABadge(ticket.sla_status).label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                          style={{ width: `${ticket.confidence_score || 0}%` }}
                        />
                      </div>
                      <span className="text-sm text-slate-400">{ticket.confidence_score}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-400">
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${
                        getStatusBadge(ticket.status).color
                      }`}
                    >
                      {getStatusBadge(ticket.status).label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTicket(ticket);
                      }}
                      className="p-1.5 hover:bg-slate-700 rounded-lg transition-all"
                    >
                      <Eye className="w-4 h-4 text-slate-500 hover:text-slate-300" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800">
          <p className="text-sm text-slate-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredTickets.length)} of {filteredTickets.length} tickets
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 hover:bg-slate-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-slate-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => Math.abs(page - currentPage) <= 2 || page === 1 || page === totalPages)
              .map((page, i, arr) => (
                <span key={page}>
                  {i > 0 && arr[i - 1] !== page - 1 && (
                    <span className="px-2 text-slate-600">...</span>
                  )}
                  <button
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                        : 'text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {page}
                  </button>
                </span>
              ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 hover:bg-slate-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-slate-400 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <TicketDetailsModal
          ticket={selectedTicket}
          teams={teams}
          onClose={() => setSelectedTicket(null)}
          onUpdate={() => {
            fetchData();
            onTicketUpdate();
          }}
        />
      )}
    </div>
  );

  }
