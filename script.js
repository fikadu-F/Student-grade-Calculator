document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    // Collect student information
    let name = document.getElementById("name").value.trim();
    let id = document.getElementById("studentID").value.trim();

    // Collect subject scores
    let s1 = Number(document.getElementById("score1").value);
    let s2 = Number(document.getElementById("score2").value);
    let s3 = Number(document.getElementById("score3").value);

    // Calculate average
    let average = (s1 + s2 + s3) / 3;

    // Determine grade
    let grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Determine pass or fail
    let status = average >= 50 ? "Passed" : "Failed";

    // Display result
    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = 
        <h2>Student Result</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Student ID:</b> ${id}</p>
        <p><b>Subject 1:</b> ${s1}</p>
        <p><b>Subject 2:</b> ${s2}</p>
        <p><b>Subject 3:</b> ${s3}</p>
        <hr>
        <h3>Average: ${average.toFixed(2)}</h3>
        <h3>Final Grade: ${grade}</h3>
        <h3>Status: ${status}</h3>
    ;

});