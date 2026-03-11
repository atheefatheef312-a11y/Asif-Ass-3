document.getElementById("registrationForm").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name");
let email=document.getElementById("email");
let phone=document.getElementById("phone");
let dob=document.getElementById("dob");
let event=document.getElementById("event");
let college=document.getElementById("college");
let confirm=document.getElementById("confirm");

let gender=document.querySelector('input[name="gender"]:checked');
let mode=document.querySelector('input[name="mode"]:checked');

let success=document.getElementById("successMessage");

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let valid=true;

function setInvalid(field){
field.style.border="2px solid red";
valid=false;
}

function setValid(field){
field.style.border="2px solid green";
}

if(name.value.trim()==""){
setInvalid(name);
}else{
setValid(name);
}

if(!emailPattern.test(email.value)){
setInvalid(email);
}else{
setValid(email);
}

if(phone.value.length!=10 || isNaN(phone.value)){
setInvalid(phone);
}else{
setValid(phone);
}

if(dob.value==""){
setInvalid(dob);
}else{
setValid(dob);
}

if(event.value==""){
setInvalid(event);
}else{
setValid(event);
}

if(college.value.trim()==""){
setInvalid(college);
}else{
setValid(college);
}

if(!gender){
alert("Please select gender");
valid=false;
}

if(!mode){
alert("Please select participation mode");
valid=false;
}

if(!confirm.checked){
alert("Please confirm that details are correct");
valid=false;
}

if(!valid) return;

let table=document.getElementById("participantsTable");

let newRow=table.insertRow(-1);

newRow.insertCell(0).innerText=name.value;
newRow.insertCell(1).innerText=email.value;
newRow.insertCell(2).innerText=phone.value;
newRow.insertCell(3).innerText=event.value;
newRow.insertCell(4).innerText=mode.value;

success.innerText="Registration Successful!";

setTimeout(function(){
success.innerText="";
},3000);

document.getElementById("registrationForm").reset();

});