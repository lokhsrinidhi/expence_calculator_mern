// PennyWise — all application behaviour (vanilla JavaScript)
const STORAGE_KEY = "pennywise_transactions_v1";
const THEME_KEY = "pennywise_theme_v1";
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const chartColors = ["#6558d3", "#169b70", "#e6a23c", "#df5d6a", "#4b9bd8", "#9b72c7", "#7c8798", "#d17b45", "#52a69b"];

let transactions = loadTransactions();
let editingId = null;

const elements = {
  list: document.querySelector("#transactionList"),
  empty: document.querySelector("#emptyState"),
  balance: document.querySelector("#balanceAmount"),
  income: document.querySelector("#incomeAmount"),
  expense: document.querySelector("#expenseAmount"),
  balanceNote: document.querySelector("#balanceNote"),
  dialog: document.querySelector("#transactionDialog"),
  form: document.querySelector("#transactionForm"),
  description: document.querySelector("#description"),
  amount: document.querySelector("#amount"),
  category: document.querySelector("#category"),
  date: document.querySelector("#date"),
  type: document.querySelector("#transactionType"),
  search: document.querySelector("#searchInput"),
  filter: document.querySelector("#typeFilter"),
  chart: document.querySelector("#categoryChart"),
  legend: document.querySelector("#categoryLegend"),
  chartEmpty: document.querySelector("#chartEmpty"),
  toast: document.querySelector("#toast")
};

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(item =>
      item && typeof item.id === "string" &&
      ["income", "expense"].includes(item.type) &&
      Number.isFinite(Number(item.amount))
    ) : [];
  } catch (error) {
    console.warn("Saved transactions could not be read.", error);
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatMoney(value) {
  return currency.format(Number(value) || 0);
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function calculateTotals() {
  return transactions.reduce((totals, item) => {
    totals[item.type] += Number(item.amount);
    return totals;
  }, { income: 0, expense: 0 });
}

function renderSummary() {
  const totals = calculateTotals();
  const balance = totals.income - totals.expense;
  elements.income.textContent = formatMoney(totals.income);
  elements.expense.textContent = formatMoney(totals.expense);
  elements.balance.textContent = formatMoney(balance);
  elements.balanceNote.textContent = balance < 0 ? "Expenses are higher than income" : "Your financial snapshot";
}

function getVisibleTransactions() {
  const query = elements.search.value.trim().toLowerCase();
  const type = elements.filter.value;
  return [...transactions]
    .filter(item => type === "all" || item.type === type)
    .filter(item => `${item.description} ${item.category}`.toLowerCase().includes(query))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
}

function renderTransactions() {
  const visible = getVisibleTransactions();
  elements.list.querySelectorAll(".transaction-item, .empty-state").forEach(node => node.remove());

  if (visible.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `<div class="empty-illustration" aria-hidden="true">▤</div>
      <h3>${transactions.length ? "No matching transactions" : "No transactions yet"}</h3>
      <p>${transactions.length ? "Try changing your search or filter." : "Add your first income or expense to get started."}</p>`;
    elements.list.append(empty);
    return;
  }

  visible.forEach(item => {
    const row = document.createElement("article");
    row.className = "transaction-item";
    const symbol = item.type === "income" ? "↗" : "↘";
    const sign = item.type === "income" ? "+" : "−";
    row.innerHTML = `
      <div class="transaction-symbol ${item.type}" aria-hidden="true">${symbol}</div>
      <div class="transaction-info">
        <strong></strong>
        <span class="transaction-meta">${escapeHTML(item.category)} · ${formatDate(item.date)}</span>
      </div>
      <span class="transaction-amount ${item.type}">${sign}${formatMoney(item.amount)}</span>
      <div class="item-actions">
        <button class="small-action" type="button" data-action="edit" data-id="${item.id}" aria-label="Edit ${escapeHTML(item.description)}" title="Edit">✎</button>
        <button class="small-action" type="button" data-action="delete" data-id="${item.id}" aria-label="Delete ${escapeHTML(item.description)}" title="Delete">×</button>
      </div>`;
    row.querySelector(".transaction-info strong").textContent = item.description;
    elements.list.append(row);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function renderChart() {
  const canvas = elements.chart;
  const context = canvas.getContext("2d");
  const totals = transactions.filter(item => item.type === "expense").reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + Number(item.amount);
    return result;
  }, {});
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, entry) => sum + entry[1], 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  elements.legend.innerHTML = "";
  elements.chartEmpty.hidden = entries.length > 0;

  if (!entries.length) return;

  let start = -Math.PI / 2;
  entries.forEach(([category, amount], index) => {
    const end = start + (amount / total) * Math.PI * 2;
    context.beginPath();
    context.arc(100, 100, 76, start, end);
    context.arc(100, 100, 47, end, start, true);
    context.closePath();
    context.fillStyle = chartColors[index % chartColors.length];
    context.fill();
    start = end;

    const legend = document.createElement("div");
    legend.className = "legend-item";
    legend.innerHTML = `<span class="legend-dot" style="background:${chartColors[index % chartColors.length]}"></span>
      <span>${escapeHTML(category)}</span><strong>${formatMoney(amount)}</strong>`;
    elements.legend.append(legend);
  });
}

function renderAll() {
  renderSummary();
  renderTransactions();
  renderChart();
}

function clearErrors() {
  ["description", "amount", "category", "date"].forEach(field => {
    document.querySelector(`#${field}Error`).textContent = "";
  });
  document.querySelector("#formMessage").textContent = "";
}

function validateForm() {
  clearErrors();
  let valid = true;
  const description = elements.description.value.trim();
  const amount = Number(elements.amount.value);
  const date = elements.date.value;

  if (!description) {
    document.querySelector("#descriptionError").textContent = "Enter a description.";
    valid = false;
  }
  if (!elements.amount.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    valid = false;
  }
  if (!elements.category.value) {
    document.querySelector("#categoryError").textContent = "Choose a category.";
    valid = false;
  }
  if (!date) {
    document.querySelector("#dateError").textContent = "Choose a date.";
    valid = false;
  }
  return valid;
}

function openDialog(transaction = null) {
  editingId = transaction?.id || null;
  elements.form.reset();
  clearErrors();
  elements.type.value = transaction?.type || "expense";
  elements.description.value = transaction?.description || "";
  elements.amount.value = transaction?.amount ?? "";
  elements.category.value = transaction?.category || "Food";
  elements.date.value = transaction?.date || new Date().toISOString().slice(0, 10);
  updateTypeButtons();
  document.querySelector("#dialogTitle").textContent = editingId ? "Edit transaction" : "Add transaction";
  document.querySelector("#saveButton").textContent = editingId ? "Update transaction" : "Save transaction";
  elements.dialog.showModal();
  elements.description.focus();
}

function updateTypeButtons() {
  document.querySelectorAll(".type-choice").forEach(button => {
    const selected = button.dataset.type === elements.type.value;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function closeDialog() {
  elements.dialog.close();
  editingId = null;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.setTimeout(() => elements.toast.classList.remove("show"), 2300);
}

function handleSubmit(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const transaction = {
    id: editingId || (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
    description: elements.description.value.trim(),
    amount: Number(elements.amount.value),
    type: elements.type.value,
    category: elements.category.value,
    date: elements.date.value,
    createdAt: editingId ? (transactions.find(item => item.id === editingId)?.createdAt || Date.now()) : Date.now()
  };

  if (editingId) {
    transactions = transactions.map(item => item.id === editingId ? transaction : item);
  } else {
    transactions.push(transaction);
  }
  saveTransactions();
  renderAll();
  closeDialog();
  showToast(editingId ? "Transaction updated." : "Transaction added.");
}

function handleListClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = transactions.find(transaction => transaction.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "edit") {
    openDialog(item);
  } else if (button.dataset.action === "delete") {
    if (window.confirm(`Delete "${item.description}"?`)) {
      transactions = transactions.filter(transaction => transaction.id !== item.id);
      saveTransactions();
      renderAll();
      showToast("Transaction deleted.");
    }
  }
}

function exportCSV() {
  if (!transactions.length) {
    showToast("Add a transaction before exporting.");
    return;
  }
  const headers = ["Description", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map(item => [
    item.description, item.amount, item.type, item.category, item.date
  ]);
  const csv = [headers, ...rows].map(row =>
    row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pennywise-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("CSV export downloaded.");
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  document.querySelector("#themeToggle").textContent = isDark ? "☀" : "☾";
  document.querySelector("#themeToggle").setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function initialise() {
  document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
  document.querySelector("#year").textContent = new Date().getFullYear();
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.querySelector("#themeToggle").textContent = "☀";
    document.querySelector("#themeToggle").setAttribute("aria-label", "Switch to light mode");
  }

  document.querySelector("#addFirstButton").addEventListener("click", () => openDialog());
  document.querySelector("#closeDialogButton").addEventListener("click", closeDialog);
  document.querySelector("#cancelButton").addEventListener("click", closeDialog);
  document.querySelector("#transactionForm").addEventListener("submit", handleSubmit);
  document.querySelector("#transactionList").addEventListener("click", handleListClick);
  document.querySelector("#searchInput").addEventListener("input", renderTransactions);
  document.querySelector("#typeFilter").addEventListener("change", renderTransactions);
  document.querySelector("#exportButton").addEventListener("click", exportCSV);
  document.querySelector("#themeToggle").addEventListener("click", toggleTheme);
  document.querySelectorAll(".type-choice").forEach(button => {
    button.addEventListener("click", () => {
      elements.type.value = button.dataset.type;
      updateTypeButtons();
    });
  });
  elements.dialog.addEventListener("click", event => {
    if (event.target === elements.dialog) closeDialog();
  });
  renderAll();
}

initialise();
