const form = document.getElementById('expense-form');
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');
const categoryInput = document.getElementById('category');
const submitBtn = document.getElementById('submit-btn');
const list = document.getElementById('expense-list');

const STORAGE_KEY = 'expenses';

// In-memory list. (Loading from localStorage on reload is a later assignment.)
let expenses = [];
let editId = null;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function render() {
  list.innerHTML = '';

  expenses.forEach((exp) => {
    const li = document.createElement('li');
    li.className = 'mb-1';
    li.append(`${exp.amount} - ${exp.category} - ${exp.description} `);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger me-1';
    deleteBtn.textContent = 'Delete Expense';
    deleteBtn.addEventListener('click', () => deleteExpense(exp.id));

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-sm btn-warning';
    editBtn.textContent = 'Edit Expense';
    editBtn.addEventListener('click', () => startEdit(exp.id));

    li.append(deleteBtn, editBtn);
    list.appendChild(li);
  });
}

function resetForm() {
  form.reset();
  editId = null;
  submitBtn.textContent = 'Add Expense';
}

function startEdit(id) {
  const exp = expenses.find((e) => e.id === id);
  if (!exp) return;

  amountInput.value = exp.amount;
  descriptionInput.value = exp.description;
  categoryInput.value = exp.category;

  editId = id;
  submitBtn.textContent = 'Update Expense';
  amountInput.focus();
}

function deleteExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  if (editId === id) resetForm();
  save();
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = {
    amount: amountInput.value,
    description: descriptionInput.value.trim(),
    category: categoryInput.value,
  };

  if (editId !== null) {
    expenses = expenses.map((e) => (e.id === editId ? { ...e, ...data } : e));
  } else {
    expenses.push({ id: Date.now(), ...data });
  }

  save();
  render();
  resetForm();
});

render();