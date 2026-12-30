const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export async function fetchHealth() {
  const response = await fetch(`${API_BASE_URL}/health/`);
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchStudentDashboard(signal) {
  const response = await fetch(`${API_BASE_URL}/student/dashboard/`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Dashboard request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchStudentCourses(signal) {
  const response = await fetch(`${API_BASE_URL}/student/courses/`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Courses request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchStudentAssignments(signal) {
  const response = await fetch(`${API_BASE_URL}/student/assignments/`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Assignments request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchStudentCalendar(signal) {
  const response = await fetch(`${API_BASE_URL}/student/calendar/`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Calendar request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchStudentDeadlineWarnings(signal) {
  const response = await fetch(`${API_BASE_URL}/student/deadline-warnings/`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(
      `Deadline warnings request failed with status ${response.status}`
    );
  }
  return response.json();
}
