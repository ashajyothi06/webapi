const API = "http://localhost:8080";

// generate unique email each refresh
const email = `ash+${Date.now()}@test.com`;
const password = "secret123";

export async function testRegister() {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ash",        // min 2 chars
      email,
      password
    })
  });

  const data = await res.json();
  return { status: res.status, data };
}

export async function testLogin() {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  return { status: res.status, data };
}

export async function createTask(token) {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: "Frontend Test Task",
      status: "OPEN"
    })
  });

  const data = await res.json();
  return { status: res.status, data };
}

export async function getTasks(token) {
  const res = await fetch(`${API}/tasks?status=OPEN`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  const data = await res.json();
  return { status: res.status, data };
}
