document.getElementById("registrationForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let eventName = document.getElementById("event").value;

let mode = document.querySelector('input[name="mode"]:checked');

if(!mode){
alert("Please select mode");
return;
}

let table = document.getElementById("participantsTable");

let row = table.insertRow();

row.insertCell(0).innerText = name;
row.insertCell(1).innerText = email;
row.insertCell(2).innerText = phone;
row.insertCell(3).innerText = eventName;
row.insertCell(4).innerText = mode.value;

document.getElementById("registrationForm").reset();

});