/*CURRENT DATE IN FOOTER */

let dateElement = document.querySelectorAll("#currentDate");

dateElement.forEach(function(item) {
    item.innerHTML = new Date().toDateString();
});

/*SHOW IMAGE AFRE !) SECONDS */

setTimeout(function() {
    let image = document.getElementById("profileImage");

    if(image) {
        image.style.display = "block";
    }
}, 1000);

/* MARK TO GRADE CONVERTER */

function MarkToGrade() {

    let markInput = 
    document.getElementById("mark-input-box").value;

    let validationMessage = 
    document.getElementById("validation-message");

    let gradeResult = 
    document.getElementById("grade-result");

    let mark = parseInt(markInput);

    validationMessage.innerHTML = "";
    gradeResult.innerHTML = "";

    if (markInput === "") {
        validationMessage.innerHTML = 
        "Please enter a mark.";
        return;
    }

    if (isNaN(mark)) {
        validationMessage.innerHTML = 
        "Mark must be a number.";
        return;
    }

    if (mark < 0 || mark > 100) {
        validationMessage.innerHTML = "Mark cannot be greater than 100.";
        return;
    }

    let grade = "";

    if (mark >= 90) grade = "A";
    else if (mark >= 80)   grade = "B";
    else if (mark >= 70) grade = "C";
    else if (mark >= 60)  grade = "D";
    else if (mark >= 50) grade = "E";
    else grade = "F";
   
    gradeResult.innerHTML = "The grade is: " + grade;
}

/* STAFF PAGE */
let staff = [
     ["Brielle Williamson", "Integration Specialist", "New York", "4804", "2012/12/02", "$372,000"],
    ["Herrod Chandler", "Sales Assistant", "San Francisco", "9608", "2012/08/06", "$137,500"],
    ["Rhona Davidson", "Integration Specialist", "Tokyo", "6200", "2010/10/14", "$327,900"],
    ["Colleen Hurst", "Javascript Developer", "San Francisco", "2360", "2009/09/15", "$205,500"],
    ["Sonya Frost", "Software Engineer", "Edinburgh", "1667", "2008/12/13", "$103,600"],
    ["Jena Gaines", "Office Manager", "London", "3814", "2008/12/19", "$90,560"],
    ["Quinn Flynn", "Support Lead", "Edinburgh", "9497", "2013/03/03", "$342,000"],
    ["Tiger Nixon", "System Architect", "Edinburgh", "5421", "2011/04/25", "$320,800"],
    ["Garrett Winters", "Accountant", "Tokyo", "8422", "2011/07/25", "$170,750"],
    ["Ashton Cox", "Junior Technical Author", "San Francisco", "1562", "2009/01/12", "$86,000"],
    ["Cedric Kelly", "Senior Javascript Developer", "Edinburgh", "6224", "2012/03/29", "$433,060"],
    ["Airi Satou", "Accountant", "Tokyo", "5407", "2008/11/28", "$162,700"],
    ["Charde Marshall", "Regional Director", "San Francisco", "6741", "2008/10/16", "$470,600"],
    ["Haley Kennedy", "Senior Marketing Designer", "London", "3597", "2012/12/18", "$313,500"],
    ["Tatyana Fitzpatrick", "Regional Director", "London", "1965", "2010/03/17", "$385,750"],
    ["Michael Silva", "Marketing Designer", "London", "1581", "2012/11/27", "$198,500"],
    ["Paul Byrd", "Chief Financial Officer (CFO)", "New York", "3059", "2010/06/09", "$725,000"],
    ["Gloria Little", "Systems Administrator", "New York", "1721", "2009/04/10", "$237,500"],
    ["Bradley Greer", "Software Engineer", "London", "2558", "2012/10/13", "$132,000"],
    ["Dai Rios", "Personnel Lead", "Edinburgh", "2290", "2012/09/26", "$217,500"],
    ["Jenette Caldwell", "Development Lead", "New York", "1937", "2011/09/03", "$345,000"],
    ["Yuri Berry", "Chief Marketing Officer (CMO)", "New York", "6154", "2009/06/25", "$675,000"],
    ["Caesar Vance", "Pre-Sales Support", "New York", "8330", "2011/12/12", "$106,450"],
    ["Doris Wilder", "Sales Assistant", "Sidney", "3023", "2010/09/20", "$85,600"],
    ["Angelica Ramos", "Chief Executive Officer (CEO)", "London", "5797", "2009/10/09", "$1,200,000"],
    ["Gavin Joyce", "Developer", "Edinburgh", "8822", "2010/12/22", "$92,575"],
    ["Jennifer Chang", "Regional Director", "Singapore", "9239", "2010/11/14", "$357,650"],
    ["Brenden Wagner", "Software Engineer", "San Francisco", "1314", "2011/06/07", "$206,850"],
    ["Fiona Green", "Chief Operating Officer (COO)", "San Francisco", "2947", "2010/03/11", "$850,000"],
    ["Shou Itou", "Regional Marketing", "Tokyo", "8899", "2011/08/14", "$163,000"],
    ["Michelle House", "Integration Specialist", "Sidney", "2769", "2011/06/02", "$95,400"],
    ["Suki Burks", "Developer", "London", "6832", "2009/10/22", "$114,500"],
    ["Prescott Bartlett", "Technical Author", "London", "3606", "2011/05/07", "$145,000"],
    ["Gavin Cortez", "Team Leader", "San Francisco", "2860", "2008/10/26", "$235,500"],
    ["Martena Mccray", "Post-Sales support", "Edinburgh", "8240", "2011/03/09", "$324,050"],
    ["Unity Butler", "Marketing Designer", "San Francisco", "5384", "2009/12/09", "$85,675"]
];

let nameAscending = true;
let salaryAscending = true;

/* Display staff information */
function displayStaff() {
    
    let container = 
    document.getElementById("staff-container");

    if (!container) return;

    container.innerHTML = "";

    staff.forEach(function(member){

        container.innerHTML +=  `
        <div class="staff-card">

            <h3>${member[0]}</h3>
            <p><strong>Position:</strong></br> ${member[1]}</p>
            <p><strong>Office:</strong></br> ${member[2]}</p>
            <p><strong>ID:</strong></br> ${member[3]}</p>
            <p><strong>Start Date:</strong></br> ${member[4]}</p>
            <p><strong>Salary:</br> ${member[5]}</p>
            </div>
             `;
    });
}

/* Sort by name */
function sortByName() {

    staff.sort(function(a, b) {

         return nameAscending
         ? a[0].localeCompare(b[0])
         : b[0].localeCompare(a[0]);
    });

    nameAscending = !nameAscending;

    displayStaff();
}

/* Sort by salary */
function sortBySalary() {

     staff.sort(function(a, b) {

       let salaryA = parseInt(a[5].replace(/[$,]/g, ""));
       let salaryB = parseInt(b[5].replace(/[$,]/g, ""));
           
            return salaryAscending
            ? salaryA - salaryB
            : salaryB - salaryA;

    });

    salaryAscending = !salaryAscending;

    displayStaff();
}

/* Display data when page loads */
displayStaff();

/* TEMPERATURE CONVERTER */

function convertTemperature() {

    let temp = parseFloat(document.getElementById("temperatureInput").value);
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("temperatureResult");

    if (isNaN(temp)) {
        result.innerHTML = "Please enter a valid number.";
        return;
    }

    let output = "";
    
    // Celsius input 
    if (unit === "celsius") {

        let f = (temp * 9/5) + 32;
        let k = temp  + 273.15;

        output = `Fahrenheit ${f.toFixed(2)} °F <br> Kelvin: ${k.toFixed(2)} K`;
    }

    // Fahrenheit input
    else if (unit === "fahrenheit") {

        let c = (temp - 32) + 5/9; 
            let k = c + 273.15;

            output = `Celsius:  ${c.toFixed(2)}  °C <br> Kelvin:  ${k.toFixed(2)} K`;
    }

    // Kelvin input
    else if (unit === "kelvin") {
        let c = temp - 272.15;
        let f = (c * 9/5) + 32;

       output = `Celsius: ${c.toFixed(2)} °C <br> Fahrenheit: ${f.toFixed(2)} °F`;
    }

    result.innerHTML = output;
    }

    
