import { useMemo, useState } from "react";
import { demoPets, demoReminders, demoTasks } from "../../data/demoData";
import type { CareTask } from "../../types";
import { loadFromStorage, saveToStorage, clearStorage } from "../../utils/storage";

const TASKS_KEY = "pet-patrol-demo-tasks";

export default function PetDashboard() {
  const [tasks, setTasks] = useState<CareTask[]>(() =>
    loadFromStorage(TASKS_KEY, demoTasks),
  );

  const completed = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );

  function toggleTask(taskId: string) {
    const updated = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updated);
    saveToStorage(TASKS_KEY, updated);
  }

  function resetDemo() {
    clearStorage(TASKS_KEY);
    setTasks(demoTasks);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/pet-patrol/">🐾 Pet Patrol</a>
        <span className="demo-label">Interactive demo</span>
      </header>

      <section className="hero">
        <p className="eyebrow">HAPPY PETS, HEALTHY ROUTINES</p>
        <h1>Good care starts with a little organization.</h1>
        <p>Keep your furry friends' everyday needs in one friendly place.</p>
      </section>

      <section className="summary-card" aria-live="polite">
        <div>
          <p className="eyebrow">TODAY'S CARE</p>
          <h2>{completed} of {tasks.length} tasks completed</h2>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={completed} aria-valuemin={0} aria-valuemax={tasks.length}>
          <span style={{ width: tasks.length ? `${(completed / tasks.length) * 100}%` : "0%" }} />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR PETS</p><h2>Meet the crew</h2></div>
        </div>
        <div className="pet-grid">
          {demoPets.map((pet) => (
            <article className="pet-card" key={pet.id}>
              <div className="pet-avatar">{pet.species === "Dog" ? "🐶" : "🐱"}</div>
              <div><h3>{pet.name}</h3><p>{pet.breed} · {pet.ageLabel}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">DAILY ROUTINE</p><h2>Care checklist</h2></div>
          <button className="text-button" onClick={resetDemo}>Reset demo</button>
        </div>
        <div className="task-list">
          {tasks.map((task) => {
            const pet = demoPets.find((item) => item.id === task.petId);
            return (
              <label className={`task-row ${task.completed ? "is-complete" : ""}`} key={task.id}>
                <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
                <span className="task-icon">{task.category === "Feeding" ? "🥣" : task.category === "Water" ? "💧" : task.category === "Activity" ? "🎾" : "❤️"}</span>
                <span className="task-copy"><strong>{task.title}</strong><small>{pet?.name} · {task.timeLabel}</small></span>
                <span className="task-status">{task.completed ? "Done" : "To do"}</span>
              </label>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">COMING UP</p><h2>Health reminders</h2></div>
        </div>
        <div className="reminder-grid">
          {demoReminders.map((reminder) => {
            const pet = demoPets.find((item) => item.id === reminder.petId);
            return <article className="reminder-card" key={reminder.id}>
              <span>🩺</span><div><strong>{reminder.title}</strong><p>{pet?.name} · {reminder.dateLabel}</p></div>
            </article>;
          })}
        </div>
      </section>

      <footer><span>🐾 Pet Patrol</span><span>A STEM Fair invention</span></footer>
    </main>
  );
}
