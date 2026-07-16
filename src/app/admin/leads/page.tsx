'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CLOSED';
type ServiceType = 'WEB' | 'EDIT' | 'IOT' | 'SOCIAL' | 'MULTIPLE';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  serviceType: ServiceType;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

const statusColors: Record<LeadStatus, string> = {
  NEW: 'bg-blue-50 text-blue-700 border-blue-200',
  CONTACTED: 'bg-amber-50 text-amber-700 border-amber-200',
  QUALIFIED: 'bg-green-50 text-green-700 border-green-200',
  CLOSED: 'bg-gray-50 text-gray-500 border-gray-200',
};

const serviceLabels: Record<ServiceType, string> = {
  WEB: 'Web Development',
  EDIT: 'Creative Production',
  IOT: 'Hardware & IoT',
  SOCIAL: 'Digital Strategy',
  MULTIPLE: 'Multiple Services',
};

export default function AdminLeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [serviceFilter, setServiceFilter] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (serviceFilter) params.set('serviceType', serviceFilter);

      const res = await fetch(`/api/admin/leads?${params.toString()}`);
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      if (!res.ok) throw new Error('Failed to fetch leads');

      const data = await res.json();
      setLeads(data);
    } catch {
      setError('Failed to load leads. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, serviceFilter, router]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  function handleLogout() {
    document.cookie = 'admin-token=; path=/; max-age=0';
    router.push('/admin/login');
  }

  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <header className="bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <h1
            className="text-lg font-bold text-[var(--foreground)]"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Admin Panel
          </h1>
          <nav className="flex gap-1">
            <span
              className="px-3 py-1.5 text-sm font-medium bg-[var(--accent)] text-white"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Leads
            </span>
            <a
              href="/admin/projects"
              className="px-3 py-1.5 text-sm font-medium text-[var(--foreground-body)] hover:text-[var(--foreground)] transition-colors"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Projects
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="text-sm text-[var(--foreground-body)] hover:text-[var(--accent)] transition-colors"
          >
            View site →
          </a>
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 hover:text-red-700 transition-colors font-medium"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Heading + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2
              className="text-xl font-bold text-[var(--foreground)]"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Leads
            </h2>
            <p className="text-sm text-[var(--foreground-body)]">
              {leads.length} total {leads.length === 1 ? 'lead' : 'leads'}
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[var(--border)] bg-white text-[var(--foreground)]
                outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              <option value="">All statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="CLOSED">Closed</option>
            </select>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[var(--border)] bg-white text-[var(--foreground)]
                outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              <option value="">All services</option>
              <option value="WEB">Web Development</option>
              <option value="EDIT">Creative Production</option>
              <option value="IOT">Hardware & IoT</option>
              <option value="SOCIAL">Digital Strategy</option>
              <option value="MULTIPLE">Multiple Services</option>
            </select>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm mb-6 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchLeads} className="font-medium hover:underline">
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-[var(--border)] p-5 animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="h-4 bg-gray-200 rounded w-32" />
                  <div className="h-4 bg-gray-200 rounded w-48" />
                  <div className="flex-1" />
                  <div className="h-5 bg-gray-200 rounded w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : leads.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 bg-white border border-[var(--border)]">
            <p className="text-[var(--foreground-body)] text-sm">
              {statusFilter || serviceFilter
                ? 'No leads match the selected filters.'
                : 'No leads yet. They will appear here when someone submits the contact form.'}
            </p>
          </div>
        ) : (
          /* Leads Table */
          <div className="bg-white border border-[var(--border)]">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-[1fr_1.5fr_1fr_0.8fr_0.8fr] gap-4 px-5 py-3 border-b border-[var(--border)] text-xs font-semibold text-[var(--foreground-body)] uppercase tracking-wider">
              <span>Name</span>
              <span>Email</span>
              <span>Service</span>
              <span>Status</span>
              <span>Date</span>
            </div>

            {/* Rows */}
            {leads.map((lead) => (
              <div key={lead.id}>
                <button
                  onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
                  className="w-full grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr_0.8fr_0.8fr] gap-2 md:gap-4 px-5 py-4
                    border-b border-[var(--border-light)] hover:bg-[var(--background-alt)] transition-colors
                    text-left text-sm cursor-pointer"
                >
                  <span className="font-medium text-[var(--foreground)]">{lead.name}</span>
                  <span className="text-[var(--foreground-body)] truncate">{lead.email}</span>
                  <span className="text-[var(--foreground-body)]">{serviceLabels[lead.serviceType]}</span>
                  <span>
                    <span className={`inline-block px-2 py-0.5 text-xs font-medium border ${statusColors[lead.status]}`}>
                      {lead.status}
                    </span>
                  </span>
                  <span className="text-[var(--foreground-body)] text-xs">
                    {new Date(lead.createdAt).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric'
                    })}
                  </span>
                </button>

                {/* Expanded Detail */}
                {expandedId === lead.id && (
                  <div className="px-5 py-4 bg-[var(--background-alt)] border-b border-[var(--border)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[var(--foreground-body)] uppercase tracking-wider mb-1">Phone</p>
                        <p className="text-sm text-[var(--foreground)]">{lead.phone || 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--foreground-body)] uppercase tracking-wider mb-1">Submitted</p>
                        <p className="text-sm text-[var(--foreground)]">
                          {new Date(lead.createdAt).toLocaleString('en-US', {
                            month: 'long', day: 'numeric', year: 'numeric',
                            hour: 'numeric', minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-xs font-semibold text-[var(--foreground-body)] uppercase tracking-wider mb-1">Message</p>
                        <p className="text-sm text-[var(--foreground)] whitespace-pre-wrap leading-relaxed">
                          {lead.message}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
