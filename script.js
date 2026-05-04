const newtask = document.querySelector(".newtask")
const inp = document.querySelector('.taskin');
const addbtn = document.querySelector('.addbtn');
console.log(inp);
//const saved= JSON.parse(localStorage.getItem('tasks')) || [];
//const tasks = saved;

const button = document.querySelector('.newbtn');
const ul = document.querySelector(".ul");
button.addEventListener("click", function(){
    newtask.style.visibility = 'visible';
    console.log('clicked');
});

// saved.forEach(task => {
//      const li = document.createElement('li');
//     const span = document.createElement('span');
//     span.innerText = "• " + task;

//     li.appendChild(span);
//     ul.appendChild(li);

//      li.addEventListener('click', function(){
//         span.style.textDecoration = 'line-through';
//         task.done = true;

//         localStorage.setItem('tasks', JSON.stringify(tasks));
//     })

//     const delbtn = document.createElement('button');
//     delbtn.innerText = 'Delete';
//     li.appendChild(delbtn);

//     delbtn.addEventListener('click', function(){
//         ul.removeChild(li);
//         const text = span.innerText.replace("• ", "");
//         tasks.splice(tasks.indexOf(text), 1);
//         localStorage.setItem('tasks', JSON.stringify(tasks));
// });




addbtn.addEventListener('click',function(){
    const li=document.createElement('li');
    const span = document.createElement('span')
    span.innerText = "• " + inp.value;
    li.appendChild(span);
    // tasks.push(inp.value);
    //  localStorage.setItem('tasks',JSON.stringify(tasks));

    ul.appendChild(li);
    newtask.style.visibility = 'hidden';
    inp.value = '';

    li.addEventListener('click', function(){
        span.style.textDecoration = 'line-through';
    })

    const delbtn = document.createElement('button');
    delbtn.classList.add('delbtn');
    delbtn.innerText = 'Delete';
    li.appendChild(delbtn);

    delbtn.addEventListener('click', function(){
        ul.removeChild(li);
    })


})



 