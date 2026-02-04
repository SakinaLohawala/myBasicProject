let btn = document.querySelector(".discountBtn");
let amt = document.querySelector(".fees");
let p = document.querySelector(".dis");
let p2 = document.querySelector(".total");
let p3 = document.querySelector(".remain");
let div = document.querySelector(".div");
let amount = document.querySelector(".amount");
let courseInput = document.querySelector(".cources");
 document.querySelector("#student").addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z]/g,"");
});


let finalamt = 0; // keep global so gst() can use it

function discount() {

    if(amt.value > 0){
        btn.style.display = "block";
    }
    let num = Math.floor(Math.random() * 10) + 5;
    let value = Number(amt.value);
    let discount = value * num;
    let appDis = discount / 100;
    div.style.display = "block";

    finalamt = value - appDis; // store globally
    
    p.innerText =` Discount: ${num} %`; // fixed percentage display
    amount.innerText = `Total discount applied: ${appDis.toFixed(2)}`;
    p2.innerText = `Total Fees: ${value.toFixed(2)}`;
    p3.innerText = `Remaining amount: ${finalamt.toFixed(2)}`;

    amt.value = finalamt.toFixed(2);
    btn.style.display ="none";
    document.querySelector("#gst").style.display = "inline-block";
    
}
amt.addEventListener("input", function(){
    if(amt.value.trim() !== ""){
        btn.style.display = "inline-block";
    document.querySelector(".gst").value = "";
    document.querySelector(".cgst").value = "";
    document.querySelector(".sgst").value = "";
    document.querySelector(".final").value = "";
    document.querySelector(".div").style.display = "none";
    document.querySelector("#gst").style.display = "none";
    document.querySelector("#gst").value = "gst";
    
    
    }else{
        btn.style.display = "none";
    }
});

function check (){
    if(document.querySelector("#gst").value == "gst"){
        document.querySelector(".gst").value = "";
    document.querySelector(".cgst").value = "";
    document.querySelector(".sgst").value = "";
    document.querySelector(".final").value = "";
    }

}

function gst() {

    check();
    let final = finalamt; // use stored discounted value, don’t recalc discount
    let gstval = document.querySelector("#gst").value;
    if(isNaN (gstval) || gstval <=0) return;

    let finalgstamt = (final * gstval) / 100;
     
    document.querySelector(".gst").value = finalgstamt.toFixed(2);

    let cgst = (finalgstamt * 2)/100;
    let sgst = (finalgstamt * 2)/100;

    document.querySelector(".cgst").value = cgst.toFixed(2);
    document.querySelector(".sgst").value = sgst.toFixed(2);
    document.querySelector(".final").value = (final + finalgstamt + cgst + sgst).toFixed(2);

    
    // document.querySelector(".printBtn").style.display = "inline-block"
     enablePrintBtn();
     document.querySelector("#student").addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z]/g,"");
    enablePrintBtn();
});
    document.querySelector("#date").addEventListener("input", function(){
      enablePrintBtn();
    }  
)
    courseInput.addEventListener("change", function(){
        enablePrintBtn();
});




}
function enablePrintBtn(){
    let stu = document.querySelector("#student").value.trim();
    let date = document.querySelector("#date").value.trim();
    let cou = courseInput.value;
    if(stu !== "" && date !=="" && cou !=="select course"){
        document.querySelector(".printBtn").style.display = "inline-block";
    }
    else{
         document.querySelector(".printBtn").style.display = "none";
    }
}

// enablePrintBtn();

