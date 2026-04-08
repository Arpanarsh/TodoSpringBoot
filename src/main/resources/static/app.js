const API = '/api/tasks';

let activeStatus = '';
let activePriority = '';
let editingId = null;

// ── Fetch & Render ────────────────────────────────────────────────────────

async function loadTasks() {
  const params = new URLSearchParams();
  if (activeStatus) params.append('status', activeStatus);
  if (activePriority) params.append('priority', activePriority);

  const url = `${API}?${params.toString()}`;
  try {
    const res = await fetch(url);
    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    document.getElementById('task-list').innerHTML =
      `<div class="empty-state"><div class="empty-icon">⚠️</div><p>Failed to load tasks. Is the server running?</p></div>`;
  }
}

async function loadStats() {
  try {
    const res = await fetch(`${API}/stats`);
    const stats = await res.json();
    document.getElementById('stat-total').textContent = stats.total;
    document.getElementById('stat-completed').textContent = stats.completed;
    document.getElementById('stat-pending').textContent = stats.pending;
  } catch (_) {}
}

function renderTasks(tasks) {
  const list = document.getElementById('task-list');
  if (!tasks.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">🎉</div><p>No tasks here — enjoy!</p></div>`;
    return;
  }

  list.innerHTML = tasks.map(t => {
    const isCompleted = t.status === 'COMPLETED';
    const dueBadge = t.dueDate ? formatDue(t.dueDate) : '';
    return `
      <div class="task-card ${isCompleted ? 'completed' : ''}" data-id="${t.id}">
        <div class="task-check ${isCompleted ? 'checked' : ''}" onclick="toggleTask(${t.id})"></div>
        <div class="task-body">
          <div class="task-title">${escHtml(t.title)}</div>
          ${t.description ? `<div class="task-desc">${escHtml(t.description)}</div>` : ''}
          <div class="task-meta">
            <span class="badge badge-${t.priority}">${t.priority}</span>
            <span class="badge badge-status-${t.status}">${t.status}</span>
            ${dueBadge}
          </div>
        </div>
        <div class="task-actions">
          <button onclick="openEdit(${t.id})" title="Edit">✏️</button>
          <button class="del-btn" onclick="deleteTask(${t.id})" title="Delete">🗑️</button>
        </div>
      </div>`;
  }).join('');
}

function formatDue(dateStr) {
  const due = new Date(dateStr);
  const today = new Date();
  today.setHours(0,0,0,0);
  const isOverdue = due < today;
  const label = due.toLocaleDateString('en-GB', { day:'numeric', month:'short' });
  return `<span class="due-date ${isOverdue ? 'overdue' : ''}">📅 ${label}${isOverdue ? ' (overdue)' : ''}</span>`;
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── Create Task ───────────────────────────────────────────────────────────

document.getElementById('task-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errorEl = document.getElementById('form-error');
  errorEl.textContent = '';

  const body = {
    title: document.getElementById('title').value.trim(),
    description: document.getElementById('description').value.trim(),
    priority: document.getElementById('priority').value,
    dueDate: document.getElementById('dueDate').value || null,
  };

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json();
      errorEl.textContent = err.errors?.title || err.error || 'Failed to create task.';
      return;
    }
    e.target.reset();
    refresh();
  } catch (_) {
    errorEl.textContent = 'Network error. Is the server running?';
  }
});

// ── Toggle Complete ───────────────────────────────────────────────────────

async function toggleTask(id) {
  await fetch(`${API}/${id}/toggle`, { method: 'PATCH' });
  refresh();
}

// ── Delete Task ───────────────────────────────────────────────────────────

async function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  refresh();
}

// ── Edit Modal ────────────────────────────────────────────────────────────

async function openEdit(id) {
  const res = await fetch(`${API}/${id}`);
  const task = await res.json();
  editingId = id;

  document.getElementById('edit-id').value = id;
  document.getElementById('edit-title').value = task.title;
  document.getElementById('edit-description').value = task.description || '';
  document.getElementById('edit-priority').value = task.priority;
  document.getElementById('edit-status').value = task.status;
  document.getElementById('edit-dueDate').value = task.dueDate || '';

  document.getElementById('modal-overlay').classList.remove('hidden');
}

document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  editingId = null;
}

document.getElementById('edit-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    title: document.getElementById('edit-title').value.trim(),
    description: document.getElementById('edit-description').value.trim(),
    priority: document.getElementById('edit-priority').value,
    status: document.getElementById('edit-status').value,
    dueDate: document.getElementById('edit-dueDate').value || null,
  };

  await fetch(`${API}/${editingId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  closeModal();
  refresh();
});

// ── Filters ───────────────────────────────────────────────────────────────

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeStatus = btn.dataset.status;
    loadTasks();
  });
});

document.getElementById('priority-filter').addEventListener('change', (e) => {
  activePriority = e.target.value;
  loadTasks();
});

// ── Helpers ───────────────────────────────────────────────────────────────

function refresh() {
  loadTasks();
  loadStats();
}

// ── Init ──────────────────────────────────────────────────────────────────
refresh();
