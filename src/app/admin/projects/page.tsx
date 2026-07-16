'use client';

import { useState, useEffect, useCallback, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

type ProjectCategory = 'WEB' | 'EDIT' | 'IOT' | 'SOCIAL';

interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  clientName: string;
  summary: string;
  outcome: string | null;
  thumbnailUrl: string | null;
  isPublished: boolean;
  createdAt: string;
}

const categoryLabels: Record<ProjectCategory, string> = {
  WEB: 'Web Development',
  EDIT: 'Creative Production',
  IOT: 'Hardware & IoT',
  SOCIAL: 'Digital Strategy',
};

const emptyForm = {
  title: '',
  category: 'WEB' as ProjectCategory,
  clientName: '',
  summary: '',
  outcome: '',
  thumbnailUrl: '',
  isPublished: false,
};

export default function AdminProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/projects');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      if (!res.ok) throw new Error('Failed to fetch');
      setProjects(await res.json());
    } catch {
      setError('Failed to load projects.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  function openNewForm() {
    setFormData(emptyForm);
    setEditingId(null);
    setFormError('');
    setShowForm(true);
  }

  function openEditForm(project: Project) {
    setFormData({
      title: project.title,
      category: project.category,
      clientName: project.clientName,
      summary: project.summary,
      outcome: project.outcome || '',
      thumbnailUrl: project.thumbnailUrl || '',
      isPublished: project.isPublished,
    });
    setEditingId(project.id);
    setFormError('');
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setFormError('');
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    setSaving(true);

    try {
      const payload = {
        ...formData,
        outcome: formData.outcome || undefined,
        thumbnailUrl: formData.thumbnailUrl || undefined,
      };

      const res = await fetch('/api/admin/projects', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });

      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Something went wrong');
        setSaving(false);
        return;
      }

      closeForm();
      fetchProjects();
    } catch {
      setFormError('Failed to save project.');
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(project: Project) {
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: project.id, isPublished: !project.isPublished }),
      });
      if (res.ok) fetchProjects();
    } catch {
      // silently fail
    }
  }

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
            <a
              href="/admin/leads"
              className="px-3 py-1.5 text-sm font-medium text-[var(--foreground-body)] hover:text-[var(--foreground)] transition-colors"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Leads
            </a>
            <span
              className="px-3 py-1.5 text-sm font-medium bg-[var(--accent)] text-white"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Projects
            </span>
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
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2
              className="text-xl font-bold text-[var(--foreground)]"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Projects
            </h2>
            <p className="text-sm text-[var(--foreground-body)]">
              {projects.length} total — {projects.filter((p) => p.isPublished).length} published
            </p>
          </div>
          <button onClick={openNewForm} className="btn-primary text-sm">
            + Add project
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm mb-6 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchProjects} className="font-medium hover:underline">Retry</button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white border border-[var(--border)] p-5 animate-pulse">
                <div className="h-32 bg-gray-100 mb-4" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[var(--border)]">
            <p className="text-[var(--foreground-body)] text-sm mb-4">No projects yet.</p>
            <button onClick={openNewForm} className="btn-primary text-sm">Add your first project</button>
          </div>
        ) : (
          /* Project Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-[var(--border)] overflow-hidden group hover:border-[var(--accent)] transition-colors"
              >
                {/* Thumbnail */}
                <div className="h-40 relative overflow-hidden">
                  {project.thumbnailUrl ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--accent)]/10 to-[var(--accent-secondary)]/10 flex items-center justify-center">
                      <span className="text-3xl text-[var(--border)]">📷</span>
                    </div>
                  )}
                  {/* Status badge */}
                  <span
                    className={`absolute top-2 right-2 px-2 py-0.5 text-xs font-medium ${
                      project.isPublished
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {project.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-xs text-[var(--accent-secondary)] font-medium mb-1">
                    {categoryLabels[project.category]}
                  </p>
                  <h3
                    className="text-sm font-bold text-[var(--foreground)] mb-1"
                    style={{ fontFamily: 'var(--font-sora)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--foreground-body)] mb-1">
                    {project.clientName}
                  </p>
                  <p className="text-xs text-[var(--foreground-body)] line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                {/* Actions */}
                <div className="px-4 pb-4 flex gap-2">
                  <button
                    onClick={() => openEditForm(project)}
                    className="flex-1 text-xs py-1.5 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => togglePublish(project)}
                    className={`flex-1 text-xs py-1.5 font-medium transition-colors ${
                      project.isPublished
                        ? 'border border-amber-300 text-amber-700 hover:bg-amber-50'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {project.isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={closeForm}
          />

          {/* Modal */}
          <div className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[var(--border)]">
            <div className="sticky top-0 bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
              <h3
                className="text-lg font-bold text-[var(--foreground)]"
                style={{ fontFamily: 'var(--font-sora)' }}
              >
                {editingId ? 'Edit project' : 'New project'}
              </h3>
              <button
                onClick={closeForm}
                className="text-[var(--foreground-body)] hover:text-[var(--foreground)] text-xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-transparent text-[var(--foreground)]
                    outline-none focus:border-[var(--accent)]"
                  placeholder="Project title"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ProjectCategory })}
                    className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-white text-[var(--foreground)]
                      outline-none focus:border-[var(--accent)] cursor-pointer"
                  >
                    <option value="WEB">Web Development</option>
                    <option value="EDIT">Creative Production</option>
                    <option value="IOT">Hardware & IoT</option>
                    <option value="SOCIAL">Digital Strategy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Client name *</label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-transparent text-[var(--foreground)]
                      outline-none focus:border-[var(--accent)]"
                    placeholder="Client or company name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Summary *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-transparent text-[var(--foreground)]
                    outline-none focus:border-[var(--accent)] resize-none"
                  placeholder="Brief description of the project"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Outcome</label>
                <textarea
                  rows={2}
                  value={formData.outcome}
                  onChange={(e) => setFormData({ ...formData, outcome: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-transparent text-[var(--foreground)]
                    outline-none focus:border-[var(--accent)] resize-none"
                  placeholder="Key results or metrics (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Thumbnail URL</label>
                <input
                  type="url"
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[var(--border)] bg-transparent text-[var(--foreground)]
                    outline-none focus:border-[var(--accent)]"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                  className="w-4 h-4 accent-[var(--accent)]"
                />
                <label htmlFor="isPublished" className="text-sm text-[var(--foreground)]">
                  Publish immediately (visible on the public site)
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 py-2.5 text-sm border border-[var(--border)] text-[var(--foreground)] font-medium
                    hover:border-[var(--foreground)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2.5 text-sm bg-[var(--accent)] text-white font-semibold
                    hover:bg-[var(--accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed
                    transition-colors flex items-center justify-center gap-2"
                  style={{ fontFamily: 'var(--font-sora)' }}
                >
                  {saving ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Saving...
                    </>
                  ) : editingId ? (
                    'Update project'
                  ) : (
                    'Create project'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
