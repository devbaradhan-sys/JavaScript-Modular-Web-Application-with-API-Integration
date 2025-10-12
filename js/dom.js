// Function to update the result in DOM
export function showResult(x) {
  const resultEl = document.getElementById("result");
  resultEl.textContent = x;
  resultEl.style.color = "green"; // also manipulate CSS
}

export function renderTable(data) {
  const tbody = document.querySelector("#dataTable tbody");
  tbody.innerHTML = ""; // Clear old rows

  data.forEach(user => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.address.street + " , " + user.address.suite}</td>
      <td><a href = ${user.website}>${user.website}</a></td>
      
    `;
    tbody.appendChild(row);
  });

  
}