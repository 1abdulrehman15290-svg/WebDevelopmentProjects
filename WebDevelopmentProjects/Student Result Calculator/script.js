function calculateResult(){

    let name =
    document.getElementById("name").value;

    let roll =
    document.getElementById("roll").value;

    let english =
    Number(document.getElementById("english").value);

    let math =
    Number(document.getElementById("math").value);

    let computer =
    Number(document.getElementById("computer").value);

    let total =
    english + math + computer;

    let percentage =
    (total / 300) * 100;

    let grade;

    if(percentage >= 80){
        grade = "A";
    }

    else if(percentage >= 70){
        grade = "B";
    }

    else if(percentage >= 60){
        grade = "C";
    }

    else if(percentage >= 50){
        grade = "D";
    }

    else{
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
    `
    <h3>Result Card</h3>

    <p><b>Name:</b> ${name}</p>

    <p><b>Roll No:</b> ${roll}</p>

    <p><b>Total Marks:</b> ${total}/300</p>

    <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>

    <p><b>Grade:</b> ${grade}</p>
    `;
}