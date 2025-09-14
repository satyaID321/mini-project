// const studentName = document.querySelector("#student-name");
// const studentId = document.querySelector("#student-id");
// const email = document.querySelector("#email");
// const contact = document.querySelector("#contact");
// const submit = document.querySelector(".submit");

// const dataSection2 = document.querySelector(".data-section2");

// submit.addEventListener("click", addStudent);

// function addStudent() {
//   if (!studentName.value || !studentId.value || !email.value || !contact.value) {
//     alert("Please fill all details!");
//     return;
//   }

//   // Create record row
//   const row = document.createElement("div");
//   row.classList.add("student-row");

//   // Student data
//   const nameEl = document.createElement("div");
//   nameEl.textContent = studentName.value;

//   const idEl = document.createElement("div");
//   idEl.textContent = studentId.value;

//   const emailEl = document.createElement("div");
//   emailEl.textContent = email.value;

//   const contactEl = document.createElement("div");
//   contactEl.textContent = contact.value;

//   // Action buttons
//   const actionsEl = document.createElement("div");

//   const editBtn = document.createElement("button");
//   editBtn.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`;
//   editBtn.classList.add("edit-btn");

//   const deleteBtn = document.createElement("button");
//   deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
//   deleteBtn.classList.add("delete-btn");

//   actionsEl.appendChild(editBtn);
//   actionsEl.appendChild(deleteBtn);

//   // Append all
//   row.appendChild(nameEl);
//   row.appendChild(idEl);
//   row.appendChild(emailEl);
//   row.appendChild(contactEl);
//   row.appendChild(actionsEl);

//   dataSection2.appendChild(row);

//   // Clear form
//   studentName.value = "";
//   studentId.value = "";
//   email.value = "";
//   contact.value = "";

//   // Delete functionality
//   deleteBtn.addEventListener("click", () => {
//     row.remove();
//   });

//   // Edit functionality
//   editBtn.addEventListener("click", () => {
//     studentName.value = nameEl.textContent;
//     studentId.value = idEl.textContent;
//     email.value = emailEl.textContent;
//     contact.value = contactEl.textContent;

//     row.remove(); // remove row so updated details can be re-added
//   });
// }

/***************************************/

const studentName = document.querySelector("#student-name");
const studentID = document.querySelector("#student-id");
const studentEmail = document.querySelector("#email");
const studentContact = document.querySelector("#contact");
const studentNameFeild = document.querySelector("#studentNameFeild");
const studentIDFeild = document.querySelector("#studentIDFeild");
const studentEmailFeild = document.querySelector("#studentEmailFeild");
const studentContactFeild = document.querySelector("#studentContactFeild");

const submit = document.querySelector(".submit");

const dataSection = document.querySelector(".data-section");

submit.addEventListener("click", addToDoListItem);

function addToDoListItem(event) {
  event.preventDefault();
  if (studentName == "") return;

  const editBtn = document.createElement("button");
  editBtn.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`;
  editBtn.classList.add("edit-btn");

  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`
  deleteButton.classList.add("trash-button");
  
  dataSection.appendChild(editBtn);
  dataSection.appendChild(deleteButton);


  studentNameFeild.innerHTML = studentName.value;
  studentIDFeild.innerHTML = studentID.value;
  studentEmailFeild.innerHTML = studentEmail.value;
  studentContactFeild.innerHTML = studentContact.value;

  studentName.value = "";
  studentID.value = "";
  studentEmail.value = "";
  studentContact.value = "";

  /********************************* */

    // ---- Delete functionality ----
  deleteButton.addEventListener("click", () => {
    studentNameFeild.innerHTML = "";
    studentIDFeild.innerHTML = "";
    studentEmailFeild.innerHTML = "";
    studentContactFeild.innerHTML = "";
    editBtn.remove();
    deleteButton.remove();
  });

  // ---- Edit functionality ----
  editBtn.addEventListener("click", () => {
    studentName.value = studentNameFeild.innerHTML;
    studentID.value = studentIDFeild.innerHTML;
    studentEmail.value = studentEmailFeild.innerHTML;
    studentContact.value = studentContactFeild.innerHTML;

    // Clear the displayed fields when editing
    studentNameFeild.innerHTML = "";
    studentIDFeild.innerHTML = "";
    studentEmailFeild.innerHTML = "";
    studentContactFeild.innerHTML = "";

    // remove old buttons while editing
    editBtn.remove();
    deleteButton.remove();
  });

}
