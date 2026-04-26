const BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchTasks() {
	const res = await fetch(BASE_URL);
	if (!res.ok) throw new Error("Failed to fetch tasks");
	const json = await res.json();
	return json.data;
}

export async function createTask(title) {
	const res = await fetch(BASE_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ title }),
	});
	if (!res.ok) throw new Error("Failed to create task");
	const json = await res.json();
	return json.data;
}

export async function deleteTask(id) {
	const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
	if (!res.ok) throw new Error("Failed to delete task");
}

export async function toggleTask(id) {
	const res = await fetch(`${BASE_URL}/${id}/toggle`, { method: "PATCH" });
	if (!res.ok) throw new Error("Failed to toggle task");
	const json = await res.json();
	return json.data;
}
