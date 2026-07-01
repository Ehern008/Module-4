//STEP 1 HALF NUMBER()
// ask user for a Number, divide by 2, log the result
function halfit (n1){
n1 = Number(prompt("Enter a valid number: "))

while (Number.isNaN(n1)) {
  alert("That is not a valid number. Please try again!");
  n1 = Number(prompt("Please enter a valid number: "));
}

let n2 = n/2;
alert(`half of ${n1} is ${n2}`)
}

//STEP 2 SQUARENUMBER()
// ask user for a Number; multiply that number by itself; output the result
function squared (sqrt){
sqrt = Number(prompt("Enter a valid number: "))

while (Number.isNaN(sqrt)) {
  alert("That is not a valid number. Please try again!");
  sqrt = Number(prompt("Please enter a valid number: "));
}

let timesself = sqrt*sqrt
    alert(sqrt + " squared is: " + timesself)
}

//STEP 3 PERCENTOF()
// Ask user for two numbers (x1 and x2); divide x1/x2; multiply result by 100; output (x1 is y percent of x2) 

function parts_per_cent(p1, p2,) {
p1 = Number(prompt("Enter the first number : "))

while (Number.isNaN(p1)) {
  alert("That is not a valid number. Please try again!");
  perc1 = Number(prompt("Please enter a valid number: "));
}

p2 = Number(prompt("Enter a second number: "))

while (Number.isNaN(p2)) {
  alert("That is not a valid number. Please try again!");
  perc2 = Number(prompt("Please enter a valid number: "));
}
  let percent = (p1/p2)  * 100
  
  let short = Math.trunc(percent)

  console.log(short)

  alert(` ${p1} is ${short} percent of ${p2}`)
}

//STEP 4 FINDMODULUS()
// Input m1, input m2; calculate m2/m1, and output remainder; display message 
// 'm3 is the modulus of m1 and m2'
function remainder (m1,m2,d){
m1 = Number(prompt("Enter the first number : "))

while (Number.isNaN(m1)) {
  alert("That is not a valid number. Please try again!");
  m1 = Number(prompt("Please enter a valid number: "));
}
m2 = Number(prompt("Enter a second number: "))

while (Number.isNaN(m2)) {
  alert("That is not a valid number. Please try again!");
  m2 = Number(prompt("Please enter a valid number: "));
}
d = (m2/m1);
d = Math.trunc(d);
let modulus = (m1 % m2);
alert(` ${m1} goes into ${m2} ${d} times with remainder ${modulus} `)
}