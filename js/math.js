// Export multiple items
export function add(n1, n2) {
  return n1 + n2;
}

export function multiply(a, b) {
  return a * b;
}

// Default export (only one allowed per file)
export default function subtrAct(a, b) {
  return a - b;
}

export async function fetchUsers() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    console.log("raw res ---> ",res);
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    return await res.json();
  } catch (err) {
    console.error("API Error:", err);
    return [{id:2}];
  }
}