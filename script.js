const generateId = () => `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const IconPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconEdit = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const IconDelete = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconSave = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

const IconCancel = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconEmpty = () => (
  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);

const IconClear = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
  </svg>
);

const TodoItem = React.memo(({ task, onToggle, onDelete, onEdit }) => {
  const editInputRef = React.useRef(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editText, setEditText] = React.useState(task.text);

  React.useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleEditSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== task.text) {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') handleEditSave();
    if (event.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`} id={`task-${task.id}`}>
      <button
        className={`checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        id={`toggle-${task.id}`}
      >
        {task.completed && <IconCheck />}
      </button>

      <div className="task-content">
        {isEditing ? (
          <input
            ref={editInputRef}
            className="edit-input"
            value={editText}
            onChange={(event) => setEditText(event.target.value)}
            onKeyDown={handleKeyDown}
            id={`edit-input-${task.id}`}
            aria-label="Edit task text"
            maxLength={200}
          />
        ) : (
          <span className={`task-text ${task.completed ? 'strikethrough' : ''}`}>
            {task.text}
          </span>
        )}
        <span className="task-date">
          {new Date(task.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="action-btn save-btn" onClick={handleEditSave} id={`save-${task.id}`} title="Save changes" aria-label="Save changes" type="button">
              <IconSave />
            </button>
            <button
              className="action-btn cancel-btn"
              onClick={() => {
                setEditText(task.text);
                setIsEditing(false);
              }}
              id={`cancel-${task.id}`}
              title="Cancel editing"
              aria-label="Cancel editing"
              type="button"
            >
              <IconCancel />
            </button>
          </>
        ) : (
          <>
            <button
              className="action-btn edit-btn"
              onClick={() => setIsEditing(true)}
              disabled={task.completed}
              id={`edit-${task.id}`}
              title="Edit task"
              aria-label="Edit task"
              type="button"
            >
              <IconEdit />
            </button>
            <button className="action-btn delete-btn" onClick={() => onDelete(task.id)} id={`delete-${task.id}`} title="Delete task" aria-label="Delete task" type="button">
              <IconDelete />
            </button>
          </>
        )}
      </div>
    </li>
  );
});

const FilterBar = ({ filter, setFilter, counts }) => {
  const filters = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'active', label: 'Incomplete', count: counts.active },
    { key: 'completed', label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {filters.map((item) => (
        <button
          key={item.key}
          className={`filter-btn ${filter === item.key ? 'active' : ''}`}
          onClick={() => setFilter(item.key)}
          id={`filter-${item.key}`}
          aria-pressed={filter === item.key}
          type="button"
        >
          {item.label}
          <span className="filter-count">{item.count}</span>
        </button>
      ))}
    </div>
  );
};

const StatsBar = ({ counts }) => {
  const pct = counts.all > 0 ? Math.round((counts.completed / counts.all) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stats-text">
        <span><strong>{counts.completed}</strong> of <strong>{counts.all}</strong> tasks completed</span>
        <span className="stats-pct">{pct}%</span>
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

const OverviewPanel = ({ counts }) => (
  <section className="overview-panel" aria-label="Task overview">
    <div className="overview-copy">
      <span className="overview-tag">Daily planning workspace</span>
      <h1 className="app-title">TaskFlow</h1>
      <p className="app-subtitle">
        A focused task board for sorting priorities, clearing noise, and finishing work with more intention.
      </p>
    </div>

    <div className="overview-metrics" aria-label="Task summary">
      <div className="metric-card">
        <span className="metric-label">Total tasks</span>
        <strong className="metric-value">{counts.all}</strong>
      </div>
      <div className="metric-card">
        <span className="metric-label">In progress</span>
        <strong className="metric-value">{counts.active}</strong>
      </div>
      <div className="metric-card">
        <span className="metric-label">Completed</span>
        <strong className="metric-value">{counts.completed}</strong>
      </div>
    </div>
  </section>
);

const App = () => {
  const [tasks, setTasks] = React.useState(() => {
    try {
      const stored = localStorage.getItem('taskflow_tasks');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = React.useState('all');
  const [inputValue, setInputValue] = React.useState('');
  const [inputError, setInputError] = React.useState('');
  const [notification, setNotification] = React.useState(null);

  const inputRef = React.useRef(null);
  const notifTimerRef = React.useRef(null);

  React.useEffect(() => {
    try {
      localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  }, [tasks]);

  React.useEffect(() => {
    if (notification) {
      clearTimeout(notifTimerRef.current);
      notifTimerRef.current = setTimeout(() => setNotification(null), 2800);
    }
    return () => clearTimeout(notifTimerRef.current);
  }, [notification]);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const showNotification = (msg, type = 'success') => setNotification({ msg, type });

  const handleAddTask = () => {
    const text = inputValue.trim();

    if (!text) {
      setInputError('Please enter a task description.');
      if (inputRef.current) inputRef.current.focus();
      return;
    }

    if (text.length < 2) {
      setInputError('Task must be at least 2 characters.');
      return;
    }

    const newTask = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setInputValue('');
    setInputError('');
    setFilter('all');
    showNotification('Task added successfully.');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') handleAddTask();
    if (inputError) setInputError('');
  };

  const handleToggle = React.useCallback((id) => {
    setTasks((prev) => prev.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )));
  }, []);

  const handleDelete = React.useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    showNotification('Task removed.', 'danger');
  }, []);

  const handleEdit = React.useCallback((id, newText) => {
    setTasks((prev) => prev.map((task) => (
      task.id === id ? { ...task, text: newText } : task
    )));
    showNotification('Task updated.');
  }, []);

  const handleClearCompleted = () => {
    const count = tasks.filter((task) => task.completed).length;
    if (count === 0) return;

    setTasks((prev) => prev.filter((task) => !task.completed));
    showNotification(`Cleared ${count} completed task${count > 1 ? 's' : ''}.`, 'danger');
  };

  const counts = React.useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks]);

  const filteredTasks = React.useMemo(() => {
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    if (filter === 'active') return tasks.filter((task) => !task.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <div className="app-wrapper">
      <div className="backdrop-grid" />
      {notification && (
        <div className={`toast toast-${notification.type}`} role="status" aria-live="polite">
          {notification.type === 'success' ? 'OK' : '!'} {notification.msg}
        </div>
      )}

      <main className="app-card" role="main">
        <header className="app-header">
          <div className="app-logo">TF</div>
          <div className="header-meta">
            <span className="header-kicker">Workspace</span>
            <span className="header-date">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </header>

        <OverviewPanel counts={counts} />

        <section className="input-section" aria-label="Add new task">
          <div className="section-heading">
            <div>
              <p className="section-label">Capture task</p>
              <h2 className="section-title">Add your next priority</h2>
            </div>
          </div>

          <div className={`input-wrapper ${inputError ? 'has-error' : ''}`}>
            <input
              ref={inputRef}
              id="task-input"
              type="text"
              className="task-input"
              placeholder="What needs to be done?"
              value={inputValue}
              onChange={(event) => {
                setInputValue(event.target.value);
                if (inputError) setInputError('');
              }}
              onKeyDown={handleKeyDown}
              maxLength={200}
              aria-label="New task description"
              aria-describedby={inputError ? 'input-error' : undefined}
            />
            <button id="add-task-btn" className="add-btn" onClick={handleAddTask} aria-label="Add task" title="Add task" type="button">
              <IconPlus />
              <span>Add</span>
            </button>
          </div>

          {inputError && <p id="input-error" className="input-error" role="alert">{inputError}</p>}
        </section>

        {tasks.length > 0 && (
          <>
            <StatsBar counts={counts} />
            <FilterBar filter={filter} setFilter={setFilter} counts={counts} />
          </>
        )}

        <section aria-label="Task list">
          {filteredTasks.length > 0 ? (
            <ul className="todo-list" id="todo-list">
              {filteredTasks.map((task) => (
                <TodoItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </ul>
          ) : (
            <div className="empty-state" id="empty-state">
              <div className="empty-icon"><IconEmpty /></div>
              <p className="empty-title">
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                    ? 'No incomplete tasks right now'
                    : 'Your task list is empty'}
              </p>
              <p className="empty-sub">
                {filter === 'all' ? 'Add a task above to get started.' : 'Switch to "All" to review every task.'}
              </p>
            </div>
          )}
        </section>

        {tasks.length > 0 && (
          <footer className="app-footer">
            <span className="footer-count">{counts.active} item{counts.active !== 1 ? 's' : ''} left</span>
            {counts.completed > 0 && (
              <button id="clear-completed-btn" className="clear-btn" onClick={handleClearCompleted} type="button">
                <IconClear />
                Clear completed ({counts.completed})
              </button>
            )}
          </footer>
        )}
      </main>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
