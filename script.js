// ================================
// Employee Database
// ================================

const employees = [

{
    company:"IRC Minerals and Metals",

    companyInfo:{
        name:"IRC Minerals and Metals Lda",
        address:"EN7, Bairro Chingodzi, Cidade de Tete",
        nuit:"4003955974"
    },

    employeeNo:"001",
    name:"Updesh Bhardwaj",
    nuit:"200000001",
    position:"Manager",

    payDate:"06/05/2026",
    month:"May",

    hireDate:"10/01/2024",
    daysWorked:30,

    ot50Hours:4,
    ot100Hours:2,

    earnings:{
        salaryBase:50000,
        transport:3000,
        otherBonus:1000,
        food:1500,
        production:800,
        security:500,
        attendance:700,
        ot50:400,
        extraDiff:100,
        ot100:600
    },

    deductions:{
        auxiliary:0,
        absence:0,
        inss:1500,
        irps:2500,
        other:0
    }

},

{

    company:"North River Resources Murupula",

    companyInfo:{
        name:"NRR North River Resources (M) LDA",
        address:"Murupula Mine",
        nuit:"499999999"
    },

    employeeNo:"002",
    name:"John Smith",
    nuit:"200000002",
    position:"Operator",

    payDate:"06/05/2026",
    month:"May",

    hireDate:"01/03/2025",
    daysWorked:30,

    ot50Hours:10,
    ot100Hours:4,

    earnings:{
        salaryBase:25000,
        transport:2500,
        otherBonus:400,
        food:1200,
        production:700,
        security:300,
        attendance:500,
        ot50:1200,
        extraDiff:0,
        ot100:900
    },

    deductions:{
        auxiliary:0,
        absence:100,
        inss:900,
        irps:1200,
        other:50
    }

}

];

//=============================
// Load Companies
//=============================

const companySelect=document.getElementById("companySelect");
const employeeSelect=document.getElementById("employeeSelect");

const companies=[...new Set(employees.map(e=>e.company))];

companies.forEach(company=>{

const option=document.createElement("option");

option.value=company;
option.textContent=company;

companySelect.appendChild(option);

});

//=============================
// Company Changed
//=============================

companySelect.addEventListener("change",()=>{

employeeSelect.innerHTML="<option>Select Employee</option>";

employees
.filter(emp=>emp.company===companySelect.value)
.forEach(emp=>{

const option=document.createElement("option");

option.value=emp.employeeNo;

option.textContent=emp.name;

employeeSelect.appendChild(option);

});

});

//=============================
// Employee Selected
//=============================

employeeSelect.addEventListener("change",()=>{

const employee=employees.find(
e=>e.employeeNo===employeeSelect.value
);

if(employee){

displaySlip(employee);

}

});

//=============================
// Display Slip
//=============================

function displaySlip(emp){

// Company

document.getElementById("companyName").textContent=
emp.companyInfo.name;

document.getElementById("companyAddress").textContent=
emp.companyInfo.address;

document.getElementById("companyNuit").textContent=
emp.companyInfo.nuit;

document.getElementById("footerCompany").textContent =
emp.companyInfo.name;

// Employee

document.getElementById("empNumber").textContent=
emp.employeeNo;

document.getElementById("empName").textContent=
emp.name;

document.getElementById("empNuit").textContent=
emp.nuit;

document.getElementById("empPosition").textContent=
emp.position;

document.getElementById("hireDate").textContent=
emp.hireDate;

document.getElementById("daysWorked").textContent=
emp.daysWorked;

document.getElementById("ot50Hours").textContent=
emp.ot50Hours;

document.getElementById("ot100Hours").textContent=
emp.ot100Hours;

// Date

document.getElementById("payDate").textContent=
emp.payDate;

document.getElementById("payMonth").textContent=
emp.month;

// Earnings

const earn=emp.earnings;

document.getElementById("salaryBase").textContent=earn.salaryBase.toFixed(2);

document.getElementById("transport").textContent=earn.transport.toFixed(2);

document.getElementById("otherBonus").textContent=earn.otherBonus.toFixed(2);

document.getElementById("food").textContent=earn.food.toFixed(2);

document.getElementById("production").textContent=earn.production.toFixed(2);

document.getElementById("security").textContent=earn.security.toFixed(2);

document.getElementById("attendance").textContent=earn.attendance.toFixed(2);

document.getElementById("ot50").textContent=earn.ot50.toFixed(2);

document.getElementById("extraDiff").textContent=earn.extraDiff.toFixed(2);

document.getElementById("ot100").textContent=earn.ot100.toFixed(2);

// Total Earnings

const totalEarnings=

Object.values(earn).reduce((a,b)=>a+b,0);

document.getElementById("bonusTotal").textContent=

(
earn.otherBonus+
earn.production+
earn.security+
earn.attendance
).toFixed(2);

document.getElementById("totalEarnings").textContent=
totalEarnings.toFixed(2);

// Deductions

const ded=emp.deductions;

document.getElementById("auxiliary").textContent=ded.auxiliary.toFixed(2);

document.getElementById("absence").textContent=ded.absence.toFixed(2);

document.getElementById("inss").textContent=ded.inss.toFixed(2);

document.getElementById("irps").textContent=ded.irps.toFixed(2);

document.getElementById("otherDeduction").textContent=ded.other.toFixed(2);

const totalDeductions=

Object.values(ded).reduce((a,b)=>a+b,0);

document.getElementById("totalDeductions").textContent=
totalDeductions.toFixed(2);

document.getElementById("netSalary").textContent=
(totalEarnings-totalDeductions).toFixed(2);

}

//=============================
// Download PDF
//=============================

document.getElementById("downloadPDF").addEventListener("click",()=>{

const printContents=document.querySelector(".payslip").outerHTML;

const win=window.open("","","width=900,height=1000");

win.document.write(`
<html>

<head>

<title>Payslip</title>

<link rel="stylesheet" href="style.css">

<style>

body{

margin:20px;

}

.controls{

display:none;

}

</style>

</head>

<body>

${printContents}

<script>

window.onload=function(){

window.print();

window.onafterprint=function(){

window.close();

}

}

<\/script>

</body>

</html>
`);

win.document.close();

});