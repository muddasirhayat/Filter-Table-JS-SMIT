let data = [
  {name: "Infinix Hot 12", category: "Mobile", type: "Retail", price: "Rs. 38,000"},
  {name: "Samsung Galaxy A14", category: "Mobile", type: "Wholesale", price: "Rs. 32,000"},
  {name: "HP Laptop 240 G8", category: "Electronics", type: "Retail", price: "Rs. 125,000"},
  {name: "Denim Jeans", category: "Clothing", type: "Retail", price: "Rs. 2,800"},
  {name: "Biryani Masala", category: "Grocery", type: "Retail", price: "Rs. 250"},
  {name: "Cooking Oil 5L", category: "Grocery", type: "Wholesale", price: "Rs. 4,200"},
  {name: "Smart Watch Y68", category: "Electronics", type: "Retail", price: "Rs. 2,200"},
  {name: "School Bag", category: "Accessories", type: "Retail", price: "Rs. 1,800"},
  {name: "USB Flash Drive 32GB", category: "Electronics", type: "Wholesale", price: "Rs. 1,000"}
];

let tableBody = document.getElementById("tableBody");
let searchInput = document.getElementById("searchInput");
let categorySelect = document.getElementById("categorySelect");
let typeSelect = document.getElementById("typeSelect");

// fill dropdowns
let categories = [];
let types = [];

data.forEach(item => {
  if (!categories.includes(item.category)) {
    categories.push(item.category);
  }
  if (!types.includes(item.type)) {
    types.push(item.type);
  }
});

categories.forEach(cat => {
  let opt = document.createElement("option");
  opt.value = cat;
  opt.textContent = cat;
  categorySelect.appendChild(opt);
});

types.forEach(typ => {
  let opt = document.createElement("option");
  opt.value = typ;
  opt.textContent = typ;
  typeSelect.appendChild(opt);
});

// show data
function showTable(items) {
  tableBody.innerHTML = "";
  items.forEach(item => {
    let row = `<tr>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.type}</td>
      <td>${item.price}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

// filter data
function filterTable() {
  let search = searchInput.value.toLowerCase();
  let cat = categorySelect.value;
  let typ = typeSelect.value;

  let filtered = data.filter(item => {
    return (
      item.name.toLowerCase().includes(search) &&
      (cat === "" || item.category === cat) &&
      (typ === "" || item.type === typ)
    );
  });

  showTable(filtered);
}

// event listeners
searchInput.addEventListener("keyup", filterTable);
categorySelect.addEventListener("change", filterTable);
typeSelect.addEventListener("change", filterTable);

showTable(data);
