const prices = {
  "Top Wear": 20,
  "Bottom Wear": 25,
  "Woolen": 40
};

// ADMIN INIT
function initAdmin() {
  if (localStorage.getItem("role") !== "admin") {
    window.location.href = "login.html";
  }
  display();
}

// LOGOUT
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// ADD ORDER
function addOrder() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const type = document.getElementById("type").value;
  const qty = parseInt(document.getElementById("qty").value);
  const payment = document.getElementById("payment").value;

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const total = prices[type] * qty;

  orders.push({
    date: new Date().toLocaleDateString(),
    name,
    phone,
    type,
    qty,
    total,
    status: "Processing",
    payment
  });

  localStorage.setItem("orders", JSON.stringify(orders));

  display();
}

// DISPLAY ADMIN
function display() {
  const table = document.getElementById("table");
  if (!table) return;

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  table.innerHTML = "";

  orders.forEach((o, i) => {
    table.innerHTML += `
      <tr>
        <td>${o.date}</td>
        <td>${o.name}</td>
        <td>${o.qty}</td>
        <td>₹${o.total}</td>
        <td>
          <select onchange="changeStatus(${i}, this.value)">
            <option ${o.status=="Processing"?"selected":""}>Processing</option>
            <option ${o.status=="Delivered"?"selected":""}>Delivered</option>
          </select>
        </td>
        <td>${o.payment}</td>
      </tr>
    `;
  });

  updateDashboard(orders);
}

// DASHBOARD
function updateDashboard(orders) {
  document.getElementById("totalReq").innerText = orders.length;

  const today = new Date().toLocaleDateString();

  document.getElementById("todayReq").innerText =
    orders.filter(o => o.date === today).length;

  document.getElementById("processing").innerText =
    orders.filter(o => o.status === "Processing").length;

  document.getElementById("delivered").innerText =
    orders.filter(o => o.status === "Delivered").length;

  document.getElementById("unpaid").innerText =
    orders.filter(o => o.payment === "Unpaid")
          .reduce((s,o)=>s+o.total,0);

  document.getElementById("cash").innerText =
    orders.filter(o => o.payment === "Cash")
          .reduce((s,o)=>s+o.total,0);

  document.getElementById("online").innerText =
    orders.filter(o => o.payment === "Online")
          .reduce((s,o)=>s+o.total,0);
}

// STATUS CHANGE
function changeStatus(i, status) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders[i].status = status;
  localStorage.setItem("orders", JSON.stringify(orders));
  display();
}

// USER VIEW (NO EMAIL DEPENDENCY)
function loadUser() {
  const email = localStorage.getItem("userEmail");
  document.getElementById("userEmail").innerText = email;

  const table = document.getElementById("userTable");

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let totalCloths = 0, paid = 0, unpaid = 0;

  table.innerHTML = "";

  if (orders.length === 0) {
    totalCloths = 3;
    paid = 80;
    unpaid = 40;

    table.innerHTML = `
      <tr><td>Today</td><td>Top Wear</td><td>2</td><td>₹40</td><td>Processing</td><td>Cash</td></tr>
      <tr><td>Today</td><td>Bottom Wear</td><td>1</td><td>₹40</td><td>Delivered</td><td>Unpaid</td></tr>
    `;
  } else {
    orders.forEach(o => {
      totalCloths += o.qty;

      if (o.payment === "Unpaid") unpaid += o.total;
      else paid += o.total;

      table.innerHTML += `
        <tr>
          <td>${o.date}</td>
          <td>${o.type}</td>
          <td>${o.qty}</td>
          <td>₹${o.total}</td>
          <td>${o.status}</td>
          <td>${o.payment}</td>
        </tr>
      `;
    });
  }

  document.getElementById("totalCloths").innerText = totalCloths;
  document.getElementById("paid").innerText = paid;
  document.getElementById("unpaidUser").innerText = unpaid;
}