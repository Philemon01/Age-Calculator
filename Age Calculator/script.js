


//calculate age
function calculateAge(){

    //get the date input value
    let dateInput = document.getElementById("date");
    let dateInputValue = dateInput.value;

    //date object
    let dateOfBirth = new Date(dateInputValue);
    let actualDate = new Date();
    
    

    //calculation
    let age = actualDate.getFullYear() - dateOfBirth.getFullYear();

   

    //compare the month difference and log into age
    let actualMonth = actualDate.getMonth();
    let dateOfBirthMonth = dateOfBirth.getMonth();

    let actualDay = actualDate.getDay();
    dateOfBirthDay = dateOfBirth.getDay();
    

    if (dateOfBirthMonth > actualMonth) {
        age = age - 1;
    }

    //display the age 
    document.getElementById('calculatedage').innerHTML= `You are ${age} years old.`;
    let outPut = document.getElementById("calculatedage");


    if(dateInputValue === ""){
        outPut.innerHTML="<p class='go' >enter valid date !!</p>";
    }else if(age == 0){
        let underAge = actualMonth-dateOfBirthMonth;
        outPut.innerHTML=`You are ${underAge} Month(s) old `;
    }
}



