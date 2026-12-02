import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { apiFetch } from '../../api/client';

export default function AccountModal() {
  const { accountOpen, setAccountOpen, user, token, login, register, logout } = useStore();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Authenticated Atelier Styling Tasks state
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskError, setTaskError] = useState('');

  useEffect(() => {
    if (!accountOpen || !token || !user) return;
    apiFetch('/tasks', { token })
      .then((data) => setTasks(data.tasks || []))
      .catch(() => {});
  }, [accountOpen, token, user]);

  if (!accountOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      setPassword('');
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    setTaskError('');
    try {
      const data = await apiFetch('/tasks', {
        method: 'POST',
        token,
        body: { title: taskTitle.trim(), priority: 'medium' },
      });
      setTasks((prev) => [data.task, ...prev]);
      setTaskTitle('');
    } catch (err) {
      setTaskError(err.message);
    }
  };

  const handleToggleTask = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const data = await apiFetch(`/tasks/${task._id}`, {
        method: 'PATCH',
        token,
        body: { status: nextStatus },
      });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? data.task : t)));
    } catch {
      // ignore
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await apiFetch(`/tasks/${taskId}`, { method: 'DELETE', token });
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Client Account"
    >
      <div className="w-full max-w-md bg-surface border border-outline-strong p-6 flex flex-col gap-5 shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
        <div className="flex items-center justify-between border-b border-outline pb-3">
          <span className="font-display text-headline-sm text-on-surface uppercase tracking-wider">
            {user ? 'Client Atelier' : mode === 'login' ? 'Client Sign In' : 'Create Account'}
          </span>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            aria-label="Close Account Modal"
            className="material-symbols-outlined text-[20px] text-on-surface"
          >
            close
          </button>
        </div>

        {user ? (
          <div className="flex flex-col gap-4">
            <div className="bg-surface-container border border-outline p-3 flex items-center justify-between">
              <div>
                <p className="font-title text-title-md text-on-surface">{user.name}</p>
                <p className="font-mono text-mono-sm text-on-surface-variant">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="px-3 py-1.5 border border-outline-strong font-label text-label-sm uppercase hover:border-primary"
              >
                Sign Out
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-on-surface">
                Styling &amp; Tailoring Notes
              </span>
              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Add tailoring or wardrobe task..."
                  className="flex-1 px-3 py-2 bg-surface border border-outline-strong font-body text-body-sm focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary font-label text-label-sm uppercase"
                >
                  Add
                </button>
              </form>
              {taskError && <p className="font-body text-body-sm text-error">{taskError}</p>}
              <ul className="flex flex-col gap-2 max-h-48 overflow-y-auto pt-1">
                {tasks.length === 0 ? (
                  <li className="font-body text-body-sm text-on-surface-variant">
                    No styling notes yet.
                  </li>
                ) : (
                  tasks.map((task) => (
                    <li
                      key={task._id}
                      className="flex items-center justify-between gap-2 border border-outline p-2.5 bg-surface-container"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleTask(task)}
                        className={`text-left font-body text-body-sm flex-1 ${
                          task.status === 'completed'
                            ? 'line-through text-on-surface-variant'
                            : 'text-on-surface'
                        }`}
                      >
                        {task.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task._id)}
                        aria-label="Delete note"
                        className="material-symbols-outlined text-[16px] text-on-surface-variant hover:text-error"
                      >
                        delete
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        ) : (
          <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3">
            {mode === 'register' && (
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="px-3.5 py-2.5 bg-surface border border-outline-strong font-body text-body-md focus:outline-none focus:border-primary"
              />
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="px-3.5 py-2.5 bg-surface border border-outline-strong font-body text-body-md focus:outline-none focus:border-primary"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="px-3.5 py-2.5 bg-surface border border-outline-strong font-body text-body-md focus:outline-none focus:border-primary"
            />
            {authError && <p className="font-body text-body-sm text-error">{authError}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="py-3 bg-primary text-on-primary font-label text-label-md uppercase hover:bg-charcoal transition-colors duration-state-change disabled:opacity-50"
            >
              {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === 'login' ? 'register' : 'login'));
                setAuthError('');
              }}
              className="font-body text-body-sm text-on-surface-variant underline text-center pt-1"
            >
              {mode === 'login'
                ? 'New to LUXE THREADS? Create an account'
                : 'Already registered? Sign in'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
