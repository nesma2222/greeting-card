function sayHello()
{
    document.getElementById("message").innerHTML="Hello Sir This is my Javascript interaction!";
}

function greetUser()
{
    let name=document.getElementById("nameInput").value;
    document.getElementById("greetMessage").innerHTML="Nice to meet you," +name+ "!";
    let age=document.getElementById("ageinput").value;
    document.getElementById("greetage").innerHTML="age:" +age;
}