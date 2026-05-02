const newtask = document.querySelector(".newtask")
const inp = document.querySelector('.taskin');
const addbtn = document.querySelector('.addbtn');
console.log(inp);
const button = document.querySelector('.newbtn');
const ul = document.querySelector(".ul");
button.addEventListener("click", function(){
    newtask.style.visibility = 'visible';
    console.log('clicked');
})

addbtn.addEventListener('click',function(){
    const li=document.createElement('li');
    const span = document.createElement('span')
    span.innerText = "• " + inp.value;
    li.appendChild(span);
    ul.appendChild(li)
    newtask.style.visibility = 'hidden';
    inp.value = '';

    li.addEventListener('click', function(){
        this.style.textDecoration = 'line-through';
    })

    const delbtn = document.createElement('button');
    delbtn.innerText = 'Delete';
    li.appendChild(delbtn);

    delbtn.addEventListener('click', function(){
        ul.removeChild(li);
    })


})

// li.classList.add('task');
// const task = document.querySelector("task");


 