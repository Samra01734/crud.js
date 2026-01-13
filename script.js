let selectedRow = null;

// Form submit event
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  onFormSubmit();
});

function onFormSubmit() {
  let formData = readFormData();

  if (selectedRow === null) {
    insertNewRecord(formData);
  } else {
    updateRecord(formData);
  }

  resetForm();
}

// Read form values
function readFormData() {
  return {
    fullName: document.getElementById("fullName").value,
    empCode: document.getElementById("empCode").value,
    salary: document.getElementById("salary").value,
    city: document.getElementById("city").value
  };
}

// Insert new record
function insertNewRecord(data) {
  let table = document
    .getElementById("emplyeelist")
    .getElementsByTagName("tbody")[0];

  let newRow = table.insertRow();

  newRow.insertCell(0).innerHTML = data.fullName;
  newRow.insertCell(1).innerHTML = data.empCode;
  newRow.insertCell(2).innerHTML = data.salary;
  newRow.insertCell(3).innerHTML = data.city;
  newRow.insertCell(4).innerHTML = `
    <button class="edit" onclick="onEdit(this)">Edit</button>
    <button class="delete" onclick="onDelete(this)">Delete</button>
  `;
}

// Edit record
function onEdit(btn) {
  selectedRow = btn.parentElement.parentElement;

  document.getElementById("fullName").value = selectedRow.cells[0].innerHTML;
  document.getElementById("empCode").value = selectedRow.cells[1].innerHTML;
  document.getElementById("salary").value = selectedRow.cells[2].innerHTML;
  document.getElementById("city").value = selectedRow.cells[3].innerHTML;
}

// Update record
function updateRecord(formData) {
  selectedRow.cells[0].innerHTML = formData.fullName;
  selectedRow.cells[1].innerHTML = formData.empCode;
  selectedRow.cells[2].innerHTML = formData.salary;
  selectedRow.cells[3].innerHTML = formData.city;
}

// Delete record
function onDelete(btn) {
  if (confirm("Are you sure you want to delete this record?")) {
    let row = btn.parentElement.parentElement;
    document.getElementById("emplyeelist").deleteRow(row.rowIndex);
    resetForm();
  }
}

// Reset form
function resetForm() {
  document.getElementById("fullName").value = "";
  document.getElementById("empCode").value = "";
  document.getElementById("salary").value = "";
  document.getElementById("city").value = "";
  selectedRow = null;
}
