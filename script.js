// var todo = ["Task 1", "Task 2", "Task 2", "Task 3", "Task 4"];

var list = document.querySelector('.cont ul');

// todo.forEach( element => {


//     var li = document.createElement('li');
//     // console.log(li);

  
//     var checkbox = document.createElement('input');
//     checkbox.type = "checkbox";
//     li.appendChild(checkbox);

//     var label = document.createElement('label');
//     label.textContent = element;

//     var cross = document.createElement('span');
//     cross.textContent = "❌";

//     li.appendChild(label);
//     li.appendChild(cross);

//     list.appendChild(li);
// });


let button = document.querySelector('.text button');
let input = document.querySelector('.text input');

button.addEventListener('click', function() {

    var taskInput = input.value.trim();
    console.log(taskInput);

    if (taskInput === "") {
        return
    };


    var li = document.createElement('li');

    var checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    li.appendChild(checkbox);

    var label = document.createElement('label');
    label.textContent = taskInput;
    li.appendChild(label);

    var cross = document.createElement('span');
    cross.textContent = "❌";
    cross.style.cursor = "pointer";
    li.appendChild(cross);
    cross.addEventListener('click', function() {
        li.remove();
    });



    list.appendChild(li);

    input.value = "";

});

input.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        button.click();
    }
});
