let values = document.querySelectorAll("input");
let btn = document.querySelector("#btn");
let amount = document.querySelector("#amount");
let interest = document.querySelector("#interest");
let tenure = document.querySelector("#tenure");
document.querySelector("#print").style.display = "none";

values.forEach(input =>{
    input.addEventListener("input", ()=>{
        input.value = input.value.replace(/\D/g, "");

     if(amount.value === "" || interest.value === "" || tenure.value === ""){
        btn.disabled = true;
        document.querySelector(".container2").style.display = "none";
        document.querySelector("table").style.display = "none";
        document.querySelector("#print").style.display = "none";
       
     }else{
         btn.disabled = false;
     }
    });
});


btn.addEventListener("click",()=>{
    btn.disabled = true;
     document.querySelector(".container2").style.display = "block";
     let p  = Number(amount.value);
     let r = Number(interest.value)/100/12;
     let n = Number(tenure.value)*12;
     let emi = (p * r * Math.pow(1 + r, n))/(Math.pow(1 + r, n) - 1);
     let totalinterest = emi*n-p;
     let totalamount = emi*n;
    document.querySelector("#finalamount").innerHTML = `Original principle amount : ${p}`;
    document.querySelector("#finalinterest").innerHTML = `Annual interest rate : ${interest.value} %`;
    document.querySelector("#finalmonth").innerHTML = `Total months : ${n}`;
    document.querySelector("#finalemi").innerHTML = `Monthly EMI amount : ${emi.toFixed(1)}`;
     document.querySelector("#totalinterest").innerHTML = `Total interest amount : ${totalinterest.toFixed(1)}`;
      document.querySelector("#totalamount").innerHTML = `Total amount payable : ${totalamount.toFixed(1)}`;


      document.querySelector("table").style.display = "inline";
      table(p,r,n,emi);
      document.querySelector("#print").style.display = "block";
});


function table(principle, r, month, emi) {
      
    let balance = principle;
     let table = document.getElementById("myTable").getElementsByTagName("tbody")[0];
     for(let i=1; i<=Number(tenure.value)*12; i++){
        let interest = balance*r;
        let principleParts = emi - interest;
        balance -= principleParts;

        if (i === month) balance = 0;
    let newRow = table.insertRow();
       newRow.insertCell(0).innerHTML = i;
       newRow.insertCell(1).innerHTML = emi.toFixed(1);
        newRow.insertCell(2).innerHTML = interest.toFixed(1);
        newRow.insertCell(3).innerHTML = principleParts.toFixed(1);
        newRow.insertCell(4).innerHTML = balance.toFixed(1);
     }

  
}

document.querySelector("#print").addEventListener("click",function(){
    window.print(
    document.querySelector("#print").style.display = "none",
    document.querySelector(".container").style.display = "none"
    );
})