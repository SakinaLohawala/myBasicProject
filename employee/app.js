let hide = document.querySelectorAll(".in");
const all = {
    one : document.querySelector("#yescl"),
    two : document.querySelector("#yesPresent"),
    three : document.querySelector("#yesAbsent"),
    four : document.querySelector("#hr"),
    five : document.querySelector("#hrRes"),
    six : document.querySelector("#travel"),
    seven : document.querySelector("#travelRes"),
    eight : document.querySelector("#sd"),
    nine : document.querySelector("#sdRes"),
    ten : document.querySelector("#mb"),
    eleven : document.querySelector("#mbRes"),
    twelve : document.querySelector("#food"),
    threeteen : document.querySelector("#foodRes"),
    fourteen : document.querySelector("#hr2"),
    fiveteen : document.querySelector("#hrRes2"),
    sixteen : document.querySelector("#travel2"),
    seventeen : document.querySelector("#travelRes2"),
    eightteen : document.querySelector("#sd2"),
    nineteen : document.querySelector("#sdRes2"),
    twoty : document.querySelector("#mb2"),
    twoOne : document.querySelector("#mbRes2"),
    twoTwo : document.querySelector("#food2"),
    twoThree : document.querySelector("#foodRes2"),
    twoFour : document.querySelector("#final"),
    twoFive : document.querySelector("#total")
};
document.querySelector("#yearStatus").style.display = "none";

 

hide.forEach(input => {
    input.disabled = true;
    input.addEventListener("input" , function(){
        this.value = this.value.replace(/\D/g, "");
    });
});



const years = document.querySelector("#year");
years.disabled = false;
document.querySelector("#month").disabled = true;

function validYear(){
    if(years.value >= "2000" && years.value <= "2025"){
        document.querySelector("#month").disabled = false;
         document.querySelector("#yearStatus").style.display = "none";
    }else{
        document.querySelector("#month").disabled = true;
        document.querySelector("#yearStatus").style.display = "block";
    }
}
const monthDays = document.querySelector("#monthDays")
const months = document.querySelector("#month");

function selectValid(){
    let month = parseInt(months.value);
    let year = new Date().getFullYear();
    if(month) {
        let lastDay = new Date(year,month,0).getDate();
        monthDays.value = lastDay;
    }else{
        monthDays.value = "";
    }

    document.querySelector("#perDay").disabled = false;
       if(months.value === "2" && isLeapYear(years)){
        document.querySelector("#monthStatus").innerHTML = "This is a leap year";
        document.querySelector("#monthStatus").style.color = "green";
        document.querySelector("#monthDays").value = "29";
        document.querySelector("#perDay").disabled = false;
       }else {
        document.querySelector("#monthStatus").innerHTML = "";
       }
    
}

function isLeapYear(){
      return((years.value % 4 === 0 && years.value % 100 !== 0) || (years.value % 400 === 0 ))
}

function checkPerDay (){
    if(document.querySelector("#perDay").value.length >= 4 ){
        document.querySelector("#perDayValid").style.display = "none";
        document.querySelector("#present").disabled = false;
        }else{
         document.querySelector("#perDayValid").style.display = "block";
    }
}
 document.querySelector("#absent").value = "";
 document.querySelector("#present").addEventListener("input", function(){
     let yesVal = Number(document.querySelector("#present").value);
     let absentVal = Number(document.querySelector("#monthDays").value);
     if(yesVal > absentVal){
        document.querySelector("#present").value = absentVal;
     }
});

function presentValid(){
   
    if(document.querySelector("#present").value < document.querySelector("#monthDays").value){
        document.querySelector("#absent").value = document.querySelector("#monthDays").value - document.querySelector("#present").value
        document.querySelector("#basic").disabled = false;
        document.querySelector("#yes").disabled = false ;
        document.querySelector("#no").disabled = false ;
    }else{
        document.querySelector("#absent").disabled = true;
        document.querySelector("#absent").value = "";
    }
}

const yes = document.querySelector("#yes");
const no = document.querySelector("#no");

yes.addEventListener("click", function(){
    document.querySelector(".container-3").style.visibility = "visible";
    document.querySelector(".container-2").style.visibility = "hidden";
    basicSalary();
    document.querySelector("#yescl").disabled = false;
    calculateSalary();
    Object.values(all).forEach(input => {
        if (input) input.value = "";
    });
       
});

no.addEventListener("click", function(){
    document.querySelector(".container-2").style.visibility = "visible";
    document.querySelector(".container-3").style.visibility = "hidden";
    basicSalary();
    Object.values(all).forEach(input => {
        if(input) input.value = "";
    });
});

function basicSalary(){
    let n1 = document.querySelector("#perDay").value;
    let n2 = document.querySelector("#present").value;
    document.querySelector("#basic").value = Number(n1) * Number(n2);
}

document.querySelector("#yescl").addEventListener("input", function(){
     let yesVal = Number(document.querySelector("#yescl").value);
     let absentVal = Number(document.querySelector("#absent").value);
     if(yesVal > absentVal){
        document.querySelector("#yescl").value = absentVal;
     }
});


function yesCL(){
    let n1 = document.querySelector("#yescl").value;
    let n2 = document.querySelector("#absent").value;
    let n3 = document.querySelector("#present").value
    if(Number(n1) < Number(n2)){
        document.querySelector("#yesPresent").value = Number(n1) + Number(n3);
        document.querySelector("#yesAbsent").value = Number(n2) - Number(n1);
        document.querySelectorAll("#basic, #hr, #travel, #sd, #mb, #food")
  .forEach(input => input.addEventListener("input", calculateSalary));
    }else{
         document.querySelector("#yesAbsent").value = "";
         document.querySelector("#yesPresent").value = "";
    }
    
}



function calculateSalary() {
    let basic = parseFloat(document.getElementById("basic").value) || 0;

    function getPercent(id) {
        let val = parseFloat(document.getElementById(id).value) || 0;
        if (val < 1) val = 0;
        if (val > 9) val = 9;
        return val;
    }

    let hra = getPercent("hr");
    let travel = getPercent("travel");
    let sd = getPercent("sd");
    let mb = getPercent("mb");
    let food = getPercent("food");

  
    let hraAmt = (basic * hra) / 100;
    let travelAmt = (basic * travel) / 100;
    let sdAmt = (basic * sd) / 100;
    let mbAmt = (basic * mb) / 100;
    let foodAmt = (basic * food) / 100;

    
    document.getElementById("hrRes").value = hraAmt.toFixed(2);
    document.getElementById("travelRes").value = travelAmt.toFixed(2);
    document.getElementById("sdRes").value = sdAmt.toFixed(2);
    document.getElementById("mbRes").value = mbAmt.toFixed(2);
    document.getElementById("foodRes").value = foodAmt.toFixed(2);

   
    let addition = hraAmt + travelAmt + sdAmt + mbAmt + foodAmt;

  
    let total = basic + addition;
    document.getElementById("final").style.display = "block";
    document.getElementById("total").style.display = "block";
    document.getElementById("final").value = addition.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);
}

 document.querySelectorAll("#basic, #hr, #travel, #sd, #mb, #food")
  .forEach(input => input.addEventListener("input", calculateSalary));

  
function calculateSalary2() {
    let basic = parseFloat(document.getElementById("basic").value) || 0;

    function getPercent(id) {
        let val = parseFloat(document.getElementById(id).value) || 0;
        if (val < 1) val = 0;
        if (val > 9) val = 9;
        return val;
    }

    let hra = getPercent("hr2");
    let travel = getPercent("travel2");
    let sd = getPercent("sd2");
    let mb = getPercent("mb2");
    let food = getPercent("food2");

  
    let hraAmt = (basic * hra) / 100;
    let travelAmt = (basic * travel) / 100;
    let sdAmt = (basic * sd) / 100;
    let mbAmt = (basic * mb) / 100;
    let foodAmt = (basic * food) / 100;

    
    document.getElementById("hrRes2").value = hraAmt.toFixed(2);
    document.getElementById("travelRes2").value = travelAmt.toFixed(2);
    document.getElementById("sdRes2").value = sdAmt.toFixed(2);
    document.getElementById("mbRes2").value = mbAmt.toFixed(2);
    document.getElementById("foodRes2").value = foodAmt.toFixed(2);

   
    let addition = hraAmt + travelAmt + sdAmt + mbAmt + foodAmt;

  
    let total = basic + addition;
    document.getElementById("final").style.display = "block";
    document.getElementById("total").style.display = "block";
    document.getElementById("final").value = addition.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);
}

 document.querySelectorAll("#basic, #hr2, #travel2, #sd2, #mb2, #food2")
  .forEach(input => input.addEventListener("input", calculateSalary2));
