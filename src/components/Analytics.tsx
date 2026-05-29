import { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  AlertTriangle,
  CheckCircle2,
  PieChart as PieIcon,
  Activity,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { api } from '../lib/api';
import { Ticket, Team, Category } from '../types';

export function Analytics() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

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

  // Data: Tickets by Category
  const ticketsByCategory = categories.map((cat) => ({
    name: cat.name,
    count: tickets.filter((t) => t.category?.name === cat.name).length,
  }));

  // Data: Tickets by Priority
  const ticketsByPriority = [
    { name: 'P1 Critical', count: tickets.filter((t) => t.priority === 1).length, color: '#ef4444' },
    { name: 'P2 High', count: tickets.filter((t) => t.priority === 2).length, color: '#f59e0b' },
    { name: 'P3 Medium', count: tickets.filter((t) => t.priority === 3).length, color: '#3b82f6' },
    { name: 'P4 Low', count: tickets.filter((t) => t.priority === 4).length, color: '#10b981' },
  ].filter((d) => d.count > 0);

  // Data: Team Workload
  const teamWorkload = teams.map((team) => ({
    name: team.name.replace(' Team', ''),
    open: tickets.filter((t) => t.team?.id === team.id && t.status === 'open').length,
    inProgress: tickets.filter((t) => t.team?.id === team.id && t.status === 'in_progress').length,
    resolved: tickets.filter((t) => t.team?.id === team.id && t.status === 'resolved').length,
  }));

  // Data: SLA Status
  const slaStatus = [
    { name: 'Within SLA', count: tickets.filter((t) => t.sla_status === 'within_sla').length, color: '#10b981' },
    { name: 'Near Breach', count: tickets.filter((t) => t.sla_status === 'near_breach').length, color: '#f59e0b' },
    { name: 'Breached', count: tickets.filter((t) => t.sla_status === 'breached').length, color: '#ef4444' },
  ].filter((d) => d.count > 0);

  // Data: Monthly Trends (mock data for demo)
  const monthlyTrends = [
    { month: 'Jan', tickets: 45, resolved: 40 },
    { month: 'Feb', tickets: 52, resolved: 48 },
    { month: 'Mar', tickets: 61, resolved: 55 },
    { month: 'Apr', tickets: 48, resolved: 46 },
    { month: 'May', tickets: 55, resolved: 50 },
    { month: 'Jun', tickets: 63, resolved: 58 },
  ];

  // Summary Stats
  const avgConfidence = tickets.length > 0
    ? Math.round(tickets.reduce((acc, t) => acc + (t.confidence_score || 0), 0) / tickets.length)
    : 0;
  const resolutionRate = tickets.length > 0
    ? Math.round((tickets.filter((t) => t.status === 'resolved').length / tickets.length) * 100)
    : 0;
  const breachedRate = tickets.length > 0
    ? Math.round((tickets.filter((t) => t.sla_status === 'breached').length / tickets.length) * 100)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-slate-500 text-sm">Performance metrics and insights</p>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <p className="text-xs text-slate-500 uppercase tracking-wide">Avg Confidence</p>
          </div>
          <p className="text-3xl font-bold text-white">{avgConfidence}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <p className="text-xs text-slate-500 uppercase tracking-wide">Resolution Rate</p>
          </div>
          <p className="text-3xl font-bold text-white">{resolutionRate}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <p className="text-xs text-slate-500 uppercase tracking-wide">SLA Breach Rate</p>
          </div>
          <p className="text-3xl font-bold text-white">{breachedRate}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-400" />
            <p className="text-xs text-slate-500 uppercase tracking-wide">Active Teams</p>
          </div>
          <p className="text-3xl font-bold text-white">{teams.length}</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets by Category - Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Tickets by Category</h2>
              <p className="text-sm text-slate-500">Distribution across ticket types</p>
            </div>
            <BarChart3 className="w-5 h-5 text-slate-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ticketsByCategory} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis dataKey="name" type="category" stroke="#64748b" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#06b6d4" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* SLA Status - Pie Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">SLA Status Breakdown</h2>
              <p className="text-sm text-slate-500">Current SLA compliance</p>
            </div>
            <PieIcon className="w-5 h-5 text-slate-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={slaStatus}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="count"
              >
                {slaStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value: string) => <span className="text-sm text-slate-400">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Workload - Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Team Workload Distribution</h2>
              <p className="text-sm text-slate-500">Tickets by team and status</p>
            </div>
            <Users className="w-5 h-5 text-slate-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamWorkload}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                formatter={(value: string) => <span className="text-sm text-slate-400">{value}</span>}
              />
              <Bar dataKey="open" stackId="a" fill="#06b6d4" radius={[0, 0, 0, 0]} />
              <Bar dataKey="inProgress" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="resolved" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tickets by Priority - Pie Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Tickets by Priority</h2>
              <p className="text-sm text-slate-500">Priority distribution</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-slate-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ticketsByPriority}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="count"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {ticketsByPriority.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trends - Area Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Monthly Ticket Trends</h2>
            <p className="text-sm text-slate-500">Volume and resolution over time</p>
          </div>
          <TrendingUp className="w-5 h-5 text-slate-600" />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyTrends}>
            <defs>
              <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
              }}
            />
            <Legend
              verticalAlign="top"
              height={36}
              formatter={(value: string) => <span className="text-sm text-slate-400">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="tickets"
              stroke="#06b6d4"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorTickets)"
            />
            <Area
              type="monotone"
              dataKey="resolved"
              stroke="#10b981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorResolved)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
