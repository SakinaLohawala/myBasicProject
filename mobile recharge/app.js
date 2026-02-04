const name = document.querySelector("#name");
document.querySelector("#btn1").disabled = true;
name.addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z]/g,"");
    if(this.value === ""){
        mobile.disabled = true;
         document.querySelector("#btn1").disabled = true;
    }else{
        mobile.disabled = false;
    }
});

const rechargeVal = document.querySelector("#recharge");
const mobile = document.querySelector("#number");
mobile.addEventListener("input" , function(){
        this.value = this.value.replace(/\D/g, "");
        if(this.value.length == 10){
            document.querySelector("#error-msg").innerHTML = "Valid number";
            document.querySelector("#error-msg").style.color = "green";
            rechargeVal.disabled = false;
        }else{
             document.querySelector("#error-msg").innerHTML = "Invalid number";
            document.querySelector("#error-msg").style.color = "red";
            document.querySelector("#btn1").disabled = true;
        }
    });
    mobile.addEventListener("input", () => {
  if (mobile.value.length >= 10) {
    mobile.value = mobile.value.slice(0, 10); 
     document.querySelector("#error-msg").innerHTML = "Valid number";
     document.querySelector("#error-msg").style.color = "green";
     rechargeVal.disabled = false;
  }
}); 


  
    const gst = document.querySelector("#gst");

    rechargeVal.addEventListener("change",()=>{
        if(rechargeVal.value === "select"){
           gst.value = "";
           document.querySelector("#btn1").disabled = true;
        }else{
        let recharge = parseFloat(rechargeVal.value);
        let num = (recharge*18)/100;
        let total = num + recharge;
        gst.value = total.toFixed(2);
        document.querySelector("#btn1").disabled = false;
        }  
    });

    document.querySelector("#btn1").addEventListener("click",()=>{
        document.querySelector("#btn1").disabled = true;

        document.querySelector(".container2").style.visibility = "visible";
         document.querySelector("#payno").innerHTML = `Mobile No. :- ${mobile.value}`;
         document.querySelector("#payamount").innerHTML = `Total Amount :- ${gst.value}`;
    });

const mode = document.querySelector("#mode");
const btn2 = document.querySelector("#btn2");

mode.addEventListener("change",()=>{
    btn2.disabled = false;
});

btn2.addEventListener("click",()=>{
     mode.disabled = true;
     btn2.disabled = true;
    if(mode.value === "Cash"){
        document.querySelector(".container7").style.display = "block";
        plans();
      document.querySelector(".container1").style.display = "none";
    document.querySelector(".container2").style.display = "none";
    }
    if(mode.value === "UPI"){
        document.querySelector(".container3").style.display = "block";
        let upiid = document.querySelector("#upiid");
        let upiparttern = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/;
        upiid.addEventListener("input",()=>{
            if(upiparttern.test(upiid.value)){
                document.querySelector("#upierror").innerHTML = "Valid UPI ID";
                document.querySelector("#upierror").style.color = "green";
                document.querySelector("#upibutton").disabled = false;
            }else{
                document.querySelector("#upierror").innerHTML = "Invalid UPI ID";
                document.querySelector("#upierror").style.color = "red";
                document.querySelector("#upibutton").disabled = true;
            
            }
        })
    }

    if(mode.value === "Credit"){
        document.querySelector(".container4").style.display = "block";
        let creditInput = document.querySelector("#creditno");
        let creditprattern = /^\d{16}$/;
        creditInput.addEventListener("input",()=>{
            if(creditprattern.test(creditInput.value)){
            document.querySelector("#crediterror").textContent = "Valid credit number";
            document.querySelector("#crediterror").style.color = "green";
                document.querySelector("#creditbutton").disabled = false;
        }else{
            document.querySelector("#crediterror").textContent = "Invalid credit number";
            document.querySelector("#crediterror").style.color = "red";
            document.querySelector("#creditbutton").disabled = true;    
        }

 creditInput.addEventListener("input", () => {
  if (creditInput.value.length >= 16) {
    creditInput.value = creditInput.value.slice(0, 16);
    document.querySelector("#crediterror").textContent = "Valid credit number";
    document.querySelector("#crediterror").style.color = "green";
    document.querySelector("#creditbutton").disabled = false;
  }
});
        });
        
    }


    if(mode.value === "Debit"){
        document.querySelector(".container5").style.display = "block";
        let crediInput = document.querySelector("#debitno");
         let crediprattern = /^\d{16}$/;
        crediInput.addEventListener("input",()=>{
            if(crediprattern.test(crediInput.value)){
            document.querySelector("#debiterror").textContent = "Valid debit number";
            document.querySelector("#debiterror").style.color = "green";
                document.querySelector("#debitbutton").disabled = false;
        }else{
            document.querySelector("#debiterror").textContent = "Invalid debit number";
            document.querySelector("#debiterror").style.color = "red";  
              document.querySelector("#debitbutton").disabled = true; 
        }

 crediInput.addEventListener("input", () => {
  if (crediInput.value.length >= 16) {
    crediInput.value = crediInput.value.slice(0, 16);
    document.querySelector("#debiterror").textContent = "Valid debit number";
    document.querySelector("#debiterror").style.color = "green";
    document.querySelector("#debitbutton").disabled = false;
   
  }
});
        });
    }


    if(mode.value === "Netbanking"){
         document.querySelector(".container6").style.display = "block";
         if(bank.value === "select"){
            document.querySelector("#netbanking").disabled = true;
         }else{
            document.querySelector("#netbanking").disabled = false;
         }
    }
});


const customer = document.getElementById("customer");
const mobile1 = document.getElementById("mobile1");
const  recharge1 = document.getElementById("recharge1");
const total = document.getElementById("total");
const benefit = document.getElementById("benefit");
const validity = document.getElementById("validity");
const date = document.getElementById("date");
const time = document.getElementById("time");
const expiryDate = document.getElementById("expiryDate");
const expiryTime = document.getElementById("expiryTime");
const payment6 = document.getElementById("payment6");
const upiid1 = document.getElementById("upiid1");


function plans() {
 


     customer.textContent = name.value;
    mobile1.textContent = mobile.value ;
    total.textContent = gst.value;

    let now = new Date();
     let date1 = now.toLocaleDateString();
    date.textContent = date1;

    let time1 = now.toLocaleTimeString();
    time.textContent = time1;

    let futureDate = now.setDate(now.getDate()+28);
    let now1 = new Date(futureDate);

    let time2 = now1.toLocaleTimeString();
    


    let futureDate1 = now.setDate(now.getDate()+56);
    let now2 = new Date(futureDate1);


    let futureDate2 = now.setDate(now.getDate()+84);
    let now3 = new Date(futureDate2);

if(rechargeVal.value === "299"){
     recharge1.textContent = "299 - 28days";
        benefit.textContent = `1GB per day`;
        validity.textContent = `28days`;
        expiryDate.textContent = now1.toLocaleDateString();
        expiryTime.textContent = time2;
       
        // expiryTime.textContent = 
    }else if(rechargeVal.value === "599"){
         recharge1.textContent = "599 - 56days";
        benefit.textContent = `2GB per days`;
        validity.textContent = `56days`;
        expiryDate.textContent = now2.toLocaleDateString();
        expiryTime.textContent = time2;
    } else if(rechargeVal.value === "999"){
         recharge1.textContent = "999 - 100days";
          benefit.textContent = `3GB per days`;
        validity.textContent = `100days`;
        expiryDate.textContent = now2.toLocaleDateString();
        expiryTime.textContent = time2;
    }
    else{
         recharge1.textContent = "799 - 84days";
        benefit.textContent = `2.5GB per days`;
        validity.textContent = `84days`;
        expiryDate.textContent = now3.toLocaleDateString();
        expiryTime.textContent = time2;

    }
    



    payment6.textContent = mode.value;

}

document.querySelector("#upibutton").addEventListener("click",()=>{
    Swal.fire({
      title: "Success",
      text: "✅ Recharge successfully!",
      icon: "success",
      confirmButtonText: "OK"
    });
  document.querySelector(".container7").style.display = "block"
    plans();
    upiid1.textContent = `UPI ID :- ${document.querySelector("#upiid").value}`;
    document.querySelector(".container1").style.display = "none";
    document.querySelector(".container2").style.display = "none";
});

document.querySelector("#creditbutton").addEventListener("click",()=>{
    Swal.fire({
      title: "Success",
      text: "✅ Recharge successfully!",
      icon: "success",
      confirmButtonText: "OK"
    });
  document.querySelector(".container7").style.display = "block"
    plans();
      upiid1.textContent = `Credit number :- ${document.querySelector("#creditno").value}`;
       document.querySelector(".container1").style.display = "none";
    document.querySelector(".container2").style.display = "none";
});

document.querySelector("#debitbutton").addEventListener("click",()=>{
    Swal.fire({
      title: "Success",
      text: "✅ Recharge successfully!",
      icon: "success",
      confirmButtonText: "OK"
    });
  document.querySelector(".container7").style.display = "block"
    plans();
      upiid1.textContent = `Debit number :- ${document.querySelector("#debitno").value}`;
       document.querySelector(".container1").style.display = "none";
    document.querySelector(".container2").style.display = "none";
});


document.querySelector("#netbutton").addEventListener("click",()=>{
    Swal.fire({
      title: "Success",
      text: "✅ Recharge successfully!",
      icon: "success",
      confirmButtonText: "OK"
    });
  document.querySelector(".container7").style.display = "block"
    plans();
      upiid1.textContent = `Bank name :- ${document.querySelector("#bank").value}`;
       document.querySelector(".container1").style.display = "none";
    document.querySelector(".container2").style.display = "none";
});