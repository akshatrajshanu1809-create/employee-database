const employees = []

const employeeList = document.querySelector(".employees__names--list")
const employeeInfo = document.querySelector(".employees__single--info")
const addEmployeeBtn = document.querySelector(".createEmployee")
const addEmployeeModal = document.querySelector(".addEmployee")
const addEmployeeForm = document.querySelector(".addEmployee_create")

let selectedEmployeeId = null


addEmployeeBtn.onclick = () =>{
addEmployeeModal.style.display = "flex"
}


addEmployeeModal.onclick = (e)=>{
if(e.target.className === "addEmployee"){
addEmployeeModal.style.display = "none"
}
}


addEmployeeForm.addEventListener("submit",(e)=>{

e.preventDefault()

const formData = new FormData(addEmployeeForm)

const newEmployee = {
id:Date.now(),
firstName:formData.get("firstName"),
lastName:formData.get("lastName"),
image:formData.get("imageUrl") || "https://via.placeholder.com/120",
email:formData.get("email"),
contact:formData.get("contactNumber"),
salary:formData.get("salary"),
address:formData.get("address"),
dob:formData.get("dob")
}

employees.push(newEmployee)

renderEmployeeList()

addEmployeeForm.reset()
addEmployeeModal.style.display="none"

})


function renderEmployeeList(){

employeeList.innerHTML=""

employees.forEach(emp =>{

const div = document.createElement("div")

div.classList.add("employee")

div.innerText = emp.firstName + " " + emp.lastName

div.onclick = ()=>{
selectedEmployeeId = emp.id
renderEmployeeInfo(emp)
}

employeeList.appendChild(div)

})

}


function renderEmployeeInfo(emp){

employeeInfo.innerHTML = `

<img src="${emp.image}">

<h2>${emp.firstName} ${emp.lastName}</h2>

<p><b>Email:</b> ${emp.email}</p>

<p><b>Contact:</b> ${emp.contact}</p>

<p><b>Salary:</b> ₹${emp.salary}</p>

<p><b>Address:</b> ${emp.address}</p>

<p><b>DOB:</b> ${emp.dob}</p>

<button onclick="deleteEmployee(${emp.id})">Delete</button>

`

}


function deleteEmployee(id){

const index = employees.findIndex(emp => emp.id === id)

employees.splice(index,1)

employeeInfo.innerHTML=""

renderEmployeeList()

}