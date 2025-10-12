import subtract, { add, multiply , fetchUsers} from "./math.js";
import { showResult , renderTable} from "./dom.js";

// Get DOM elements
const btnAdd = document.getElementById("btnAdd");
const btnMultiply = document.getElementById("btnMultiply");
const btnFetch = document.getElementById("btnFetch");
const btnUpload = document.getElementById("btnUpload");


btnAdd.addEventListener("click", () => {
  let n1 = Number(document.getElementById("num1").value);
  let n2 = Number(document.getElementById("num2").value);

  let result = add(n1, n2);
  showResult(`Addition: ${result}`);
});

btnMultiply.addEventListener("click", () => {
  let n1 = Number(document.getElementById("num1").value);
  let n2 = Number(document.getElementById("num2").value);

  let result = multiply(n1, n2);
  showResult(`Multiplication: ${result}`);
});

btnUpload.addEventListener("click", () => {
  let x = (document.getElementById("name").value);
  let y = (document.getElementById("email").value); 
});


btnFetch.addEventListener("click", async () => {
  showResult("Fetching data...");
  let users = await fetchUsers();
  renderTable(users);
  showResult("Data loaded successfully ✅");
});


// Example usage of default export (just for teaching)
console.log("Subtract Example:", subtract(10, 3));
