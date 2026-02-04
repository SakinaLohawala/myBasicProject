  let to = new Date().toISOString().split("T")[0];
  
  document.querySelector("input").setAttribute("max", to);

  if(document.querySelector("input").value === ""){
    document.querySelector("button").disabled = true;
  }

  document.querySelector("input").addEventListener("input", function(){
    document.querySelector("button").disabled = false;
  });





function calculate (){
    let ageVal = document.querySelector("input").value;
        let today = new Date();
        let age = new Date(ageVal);
      

        let yeardiff = today.getFullYear() - age.getFullYear();
        let monthdiff = today.getMonth() - age.getMonth();
        let daydiff = today.getDate() - age.getDate();

        if(monthdiff < 0 || (monthdiff === 0 && daydiff < 0 )){
            yeardiff --;
            monthdiff += 12;
        }
        if(daydiff < 0){
            let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            daydiff += prevMonth.getDate();
            monthdiff -- ;
        }

        document.querySelector(".year").innerHTML = `Total year: ${yeardiff}`;
        document.querySelector(".month").innerHTML = `Total month: ${monthdiff}`;
        document.querySelector(".day").innerHTML = `Total day: ${daydiff}`;
        

}