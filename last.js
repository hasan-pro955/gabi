let students = [];

const nameInput = document.getElementById("studentName");
const subject = document.getElementById("subject");
const marks = document.getElementById("marks");
const addBtn = document.getElementById("addBtn");
const avgBtn = document.getElementById("averageBtn");
const message = document.getElementById("message");
const list = document.getElementById("studentList");
const warning = document.getElementById("nameWarning");

// Name validation
nameInput.oninput = function(){
  const ok = /^[A-Za-z\s]*$/.test(this.value);
  warning.style.display = ok ? "none" : "block";
};

// Add student
addBtn.onclick = function(){

  if(!/^[A-Za-z\s]+$/.test(nameInput.value)){
    message.innerHTML = "only you can use letters";
    warning.style.display = "block";
    return;
  }

  if(!nameInput.value || !subject.value || !marks.value){
    message.innerHTML = "Fill all fields";
    return;
  }
  
  if(marks.value < 0 || marks.value > 100){
    message.innerHTML = "Marks must be 0-100";
    return;
  }

  students.push({
    name: nameInput.value,
    subject: subject.value,
    marks: Number(marks.value)
  });

  list.innerHTML += `<li>${nameInput.value} - ${subject.value} - ${marks.value}</li>`;

  message.innerHTML = "Student Added ✔";
  nameInput.value = subject.value = marks.value = "";
  warning.style.display="none";
};

// Average
avgBtn.onclick = function(){
  if(students.length==0){
    message.innerHTML="No students";
    return;
  }
  let total = students.reduce((s,x)=>s+x.marks,0);
  message.innerHTML="Average: "+(total/students.length).toFixed(2);
};
