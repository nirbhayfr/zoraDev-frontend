import { useState, useEffect } from "react";
import { fetchTasks, createTask, deleteTask, toggleTask } from "../api/api";

const styles = {
	wrapper: {
		maxWidth: "560px",
		margin: "40px auto",
		padding: "0 16px",
		fontFamily: "monospace",
	},
	heading: {
		fontSize: "1.4rem",
		marginBottom: "20px",
		borderBottom: "2px solid #000",
		paddingBottom: "8px",
	},
	form: {
		display: "flex",
		gap: "8px",
		marginBottom: "24px",
	},
	input: {
		flex: 1,
		padding: "6px 10px",
		fontSize: "0.95rem",
		border: "1px solid #aaa",
		borderRadius: "3px",
		fontFamily: "monospace",
	},
	addBtn: {
		padding: "6px 14px",
		fontSize: "0.9rem",
		cursor: "pointer",
		border: "1px solid #333",
		borderRadius: "3px",
		background: "#fff",
		fontFamily: "monospace",
	},
	error: {
		color: "red",
		fontSize: "0.85rem",
		marginBottom: "12px",
	},
	list: {
		listStyle: "none",
		padding: 0,
		margin: 0,
	},
	item: {
		display: "flex",
		alignItems: "center",
		gap: "10px",
		padding: "8px 6px",
		borderBottom: "1px solid #ddd",
	},
	checkbox: {
		cursor: "pointer",
		width: "15px",
		height: "15px",
		flexShrink: 0,
	},
	label: (completed) => ({
		flex: 1,
		fontSize: "0.95rem",
		textDecoration: completed ? "line-through" : "none",
		color: completed ? "#888" : "#000",
		cursor: "pointer",
		wordBreak: "break-word",
	}),
	deleteBtn: {
		padding: "3px 9px",
		fontSize: "0.8rem",
		cursor: "pointer",
		border: "1px solid #ccc",
		borderRadius: "3px",
		background: "#fff",
		color: "#c00",
		fontFamily: "monospace",
		flexShrink: 0,
	},
	empty: {
		color: "#999",
		fontSize: "0.9rem",
		padding: "10px 0",
	},
	loading: {
		fontSize: "0.9rem",
		color: "#555",
		padding: "10px 0",
	},
};

export default function TaskManager() {
	const [tasks, setTasks] = useState([]);
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [adding, setAdding] = useState(false);

	useEffect(() => {
		fetchTasks()
			.then(setTasks)
			.catch(() => setError("Could not load tasks."))
			.finally(() => setLoading(false));
	}, []);

	async function handleAdd(e) {
		e.preventDefault();
		const title = input.trim();
		if (!title) return;
		setAdding(true);
		setError("");
		try {
			const task = await createTask(title);
			setTasks((prev) => [...prev, task]);
			setInput("");
		} catch {
			setError("Failed to add task.");
		} finally {
			setAdding(false);
		}
	}

	async function handleDelete(id) {
		try {
			await deleteTask(id);
			setTasks((prev) => prev.filter((t) => t.id !== id));
		} catch {
			setError("Failed to delete task.");
		}
	}

	async function handleToggle(id) {
		try {
			const updated = await toggleTask(id);
			setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
		} catch {
			setError("Failed to update task.");
		}
	}

	return (
		<div style={styles.wrapper}>
			<h1 style={styles.heading}>Task Manager</h1>

			<form style={styles.form} onSubmit={handleAdd}>
				<input
					style={styles.input}
					type="text"
					placeholder="New task..."
					value={input}
					onChange={(e) => setInput(e.target.value)}
					disabled={adding}
				/>
				<button
					style={styles.addBtn}
					type="submit"
					disabled={adding}
				>
					{adding ? "Adding..." : "Add"}
				</button>
			</form>

			{error && <p style={styles.error}>{error}</p>}

			{loading ? (
				<p style={styles.loading}>Loading tasks...</p>
			) : tasks.length === 0 ? (
				<p style={styles.empty}>No tasks yet.</p>
			) : (
				<ul style={styles.list}>
					{tasks.map((task) => (
						<li key={task.id} style={styles.item}>
							<input
								type="checkbox"
								style={styles.checkbox}
								checked={task.completed}
								onChange={() => handleToggle(task.id)}
							/>
							<span
								style={styles.label(task.completed)}
								onClick={() => handleToggle(task.id)}
							>
								{task.title}
							</span>
							<button
								style={styles.deleteBtn}
								onClick={() => handleDelete(task.id)}
							>
								delete
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
