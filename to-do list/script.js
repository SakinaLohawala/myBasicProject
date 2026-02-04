let editRow = null;
const submit = document.getElementById("submit");
document.querySelector("#name").addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z]/g,"");
});


function validateForm() {
  let valid = true;

  
  let name = document.getElementById("name").value.trim();
  if (!name) {
    document.getElementById("error-name").innerText = "Name is required";
    document.getElementById("error-name").style.visibility ="visible";
    valid = false;
  } else {
      document.getElementById("error-name").style.visibility ="hidden";
  }

  
  let email = document.getElementById("email").value.trim();
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email) {
    document.getElementById("error-email").innerText = "Email is required";
    document.getElementById("error-email").style.visibility ="visible";
    valid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("error-email").innerText = "Invalid email";
    valid = false;
  } else {
      document.getElementById("error-email").style.visibility ="hidden";
  }

  
  let pass = document.getElementById("pass").value.trim();
  if (!pass) {
    document.getElementById("error-pass").innerText = "Password is required";
    document.getElementById("error-pass").style.visibility ="visible";
    valid = false;
  } else {
      document.getElementById("error-pass").style.visibility ="hidden";
  }


  let gender = document.querySelector('input[name="gender"]:checked')?.value || "";
  if (!gender) {
    document.getElementById("error-gender").innerText = "Select gender";
    document.getElementById("error-gender").style.visibility ="visible";
    valid = false;
  } else {
      document.getElementById("error-gender").style.visibility ="hidden";
  }

 
  let city = document.getElementById("city").value.trim();
  if (!city) {
    document.getElementById("error-city").innerText = "City is required";
      document.getElementById("error-city").style.visibility ="visible";
    valid = false;
  } else {
    document.getElementById("error-city").style.visibility ="hidden";
  }

  
  let interests = [];
  document.querySelectorAll('input[name="interest"]:checked').forEach(cb => {
    interests.push(cb.value);
  });
  if (interests.length === 0) {
    document.getElementById("error-interest").innerText = "Select at least one interest";
    document.getElementById("error-interest").style.visibility ="visible";
    valid = false;
  } else {
      document.getElementById("error-interest").style.visibility ="hidden";
  }

  submit.disabled = !valid;
  return valid;
}

document.querySelectorAll("input, select").forEach(input => {
  input.addEventListener("input", validateForm);
  input.addEventListener("change", validateForm);
});


validateForm();

function addData() {
  if (!validateForm()) {
    return; 
  }
  submit.innerText = "ADD";

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let pass = document.getElementById("pass").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked')?.value || "";
  let city = document.getElementById("city").value.trim();

  let interests = [];
  document.querySelectorAll('input[name="interest"]:checked').forEach(cb => {
    interests.push(cb.value);
  });

  let table = document.getElementById("myTable").getElementsByTagName("tbody")[0];

  if (editRow == null) {
    let newRow = table.insertRow();
    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = email;
    newRow.insertCell(2).innerHTML = pass;
    newRow.insertCell(3).innerHTML = gender;
    newRow.insertCell(4).innerHTML = city;
    newRow.insertCell(5).innerHTML = interests.join(", ");
    newRow.insertCell(6).innerHTML =` <button style = " width:50%;" onclick="editRowData(this)">Edit</button>`;
    newRow.insertCell(7).innerHTML = `<button style = " width:50%;" onclick="deleteRow(this)">Delete</button>`;

    Swal.fire({
      title: "Success",
      text: "✅ Submitted successfully!",
      icon: "success",
      confirmButtonText: "OK"
    });
    
  } else {
    editRow.cells[0].innerHTML = name;
    editRow.cells[1].innerHTML = email;
    editRow.cells[2].innerHTML = pass;
    editRow.cells[3].innerHTML = gender;
    editRow.cells[4].innerHTML = city;
    editRow.cells[5].innerHTML = interests.join(", ");
    editRow = null;

     Swal.fire({
      title: "Edited",
      text: "✅Row is edited successfully",
      icon: "info",
      confirmButtonText: "OK"
    });
  }

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("pass").value = "";
  document.querySelectorAll('input[name="gender"]').forEach(r => r.checked = false);
  document.querySelectorAll('input[name="interest"]').forEach(cb => cb.checked = false);
  document.getElementById("city").value = "";

  validateForm(); 
}


function editRowData(button) {
  let row = button.parentNode.parentNode;

   Swal.fire({
      title: "Do you want to edit this row?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel"
    }).then((result)=>{
      if(result.isConfirmed){
        editRow = row;
        document.getElementById("name").value = editRow.cells[0].innerHTML;
        document.getElementById("email").value = editRow.cells[1].innerHTML;
        document.getElementById("pass").value = editRow.cells[2].innerHTML;

         let genderValue = editRow.cells[3].innerHTML;
    document.querySelectorAll('input[name="gender"]').forEach(r => {
      r.checked = (r.value === genderValue);
    });
      
    document.getElementById("city").value =  editRow.cells[4].innerHTML;

    let selectedInterests = editRow.cells[5].innerHTML.split(", ");
    document.querySelectorAll('input[name="interest"]').forEach(cb => {
      cb.checked = selectedInterests.includes(cb.value);
    });
    submit.innerText = "Update";

      }
    })

  
  };



function deleteRow(button) {
  let row = button.parentNode.parentNode;

 Swal.fire({
  title: "Are you sure?",
  text: "Do you really want to delete this row.....",
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes",
  cancelButtonText: "Cancel"
 }).then((result)=>{
  if(result.isConfirmed){
    row.parentNode.removeChild(row);
    Swal.fire("Deleted!","Row deleted successfully.","success");
  }
 });
}


submit.disabled = true;