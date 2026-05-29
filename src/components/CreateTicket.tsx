import { useState } from 'react';
import { Sparkles, RefreshCw, FileText, Upload } from 'lucide-react';
import { api } from '../lib/api';
import { AIInsightsPanel } from './AIInsightsPanel';
import { NewTicket } from '../types';

interface CreateTicketProps {
  onTicketCreated: () => void;
}

export function CreateTicket({ onTicketCreated }: CreateTicketProps) {
  const [formData, setFormData] = useState<NewTicket>({
    title: '',
    description: '',
    customer_name: '',
    customer_email: '',
    department: '',
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [showInsights, setShowInsights] = useState(false);
  const [insights, setInsights] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleAnalyze() {
    if (!formData.title || !formData.description) {
      alert('Please provide a title and description for analysis.');
      return;
    }

    setAnalyzing(true);
    setShowInsights(false);

    try {
      const analyzed = await api.analyzeTicket(formData.title, formData.description);
      setInsights(analyzed);
      setShowInsights(true);
    } catch (error) {
      console.error('Error analyzing ticket:', error);
      alert('Ticket analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  }
  async function handleSaveTicket() {
    if (!formData.title || !formData.description || !insights) {
      alert('Please analyze the ticket before saving.');
      return;
    }

    setSaving(true);
    try {
      await api.createTicket({
        title: formData.title,
        description: formData.description,
        customerName: formData.customer_name,
        customerEmail: formData.customer_email,
        department: formData.department,
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        customer_name: '',
        customer_email: '',
        department: '',
      });
      setShowInsights(false);
      setInsights(null);
      onTicketCreated();
      alert('Ticket created successfully!');
    } catch (error) {
      console.error('Error saving ticket:', error);
      alert('Error saving ticket. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Create New Ticket</h1>
          <p className="text-slate-500 text-sm">Submit a support ticket and let AI Copilot analyze it</p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Customer Name *</label>
            <input
              type="text"
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            />
          </div>

          {/* Customer Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Customer Email *</label>
            <input
              type="email"
              name="customer_email"
              value={formData.customer_email}
              onChange={handleChange}
              placeholder="john.doe@company.com"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            >
              <option value="">Select department...</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
              <option value="Customer Success">Customer Success</option>
              <option value="IT Operations">IT Operations</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Engineering">Engineering</option>
              <option value="Legal">Legal</option>
              <option value="E-commerce">E-commerce</option>
              <option value="Accounting">Accounting</option>
            </select>
          </div>
        </div>

        {/* Ticket Title */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Ticket Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief description of the issue..."
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Detailed Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={8}
            placeholder="Provide a detailed description of the issue, including any error messages, steps to reproduce, and business impact..."
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"
          />
        </div>

        {/* Attachments */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Attachments</label>
          <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-slate-600 transition-all cursor-pointer">
            <Upload className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-sm text-slate-400 mb-1">Drag and drop files here, or click to browse</p>
            <p className="text-xs text-slate-600">Maximum file size: 25MB. Supported: PDF, DOC, JPG, PNG</p>
          </div>
        </div>

        {/* Analyze Button */}
        <div className="pt-4">
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold text-base transition-all disabled:opacity-50 shadow-lg shadow-cyan-500/25"
          >
            {analyzing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                AI Copilot Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze with AI Copilot
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Insights Panel */}
      {showInsights && insights && (
        <AIInsightsPanel insights={insights} onSave={handleSaveTicket} onRegenerate={handleAnalyze} saving={saving} />
      )}
    </div>
  );
}
