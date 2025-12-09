let todos = []
let todobox = document.querySelector(".todobox")
let editIndex=null


function storeLocalStorage() {
    window.localStorage.setItem("todos", JSON.stringify(todos))
}
function getLocalStorage() {
    let data = JSON.parse(window.localStorage.getItem("todos"))
    if (data) {
        todos = data
    }
    console.log(data)
}

getLocalStorage()

function rendertodo() {
    todobox.innerHTML = ""
    if (todos.length < 1) {
        let todoDiv = document.createElement("div")
        todoDiv.innerText = "There are no todos!"
        todoDiv.className = "noTodos"
        todobox.appendChild(todoDiv)
        return
    }

    for (let i = 0; i < todos.length; i++) {
        let todoDiv = document.createElement("div")
        let btnDiv=document.createElement("div")
        btnDiv.className="btnDiv"
        let todoSpan = document.createElement("span")
        let todoTick=document.createElement("button")
        let todoDelete = document.createElement("button")
        let todoUpdate = document.createElement("button")
        todoUpdate.innerText = "Update"
        todoDelete.innerHTML = '<i class="fa fa-times" aria-hidden="true"></i>';
        todoTick.className="Tick"
        todoDelete.className="cross"
        todoUpdate.className="update"
        todoDelete.id = i
        todoUpdate.id = i

        todoDelete.addEventListener("click", function () {
            console.log(i)
            todos.splice(i, 1)
            console.log(todos)
            storeLocalStorage()
            rendertodo()
        })
        // let editIndex=null
        todoUpdate.addEventListener("click", function () {
            let input = document.querySelector("#todoinput")
            if (editIndex===i) {
                todos[i]=input.value
                editIndex=null
                input.value=""
                storeLocalStorage()
                 rendertodo()
                
            } else {
                 input.value= todos[i]
                  todoUpdate.innerText = "Save"
                 editIndex=i
            }
           
          
            
        })
        
        let isClicked=false
        todoTick.addEventListener("click",()=>{
            let input = document.querySelector("#todoinput")
            let AddBtn=document.querySelector("#AddBtn")
            if (editIndex !== i) {
                // go into update mode
                todoTick.innerHTML = '<i class="fa-regular fa-circle-check"></i>'
                input.value = todos[i]
                AddBtn.innerText = "Update"
                editIndex = i

                // change button action
                AddBtn.onclick = function () {
                    todos[editIndex] = input.value
                    input.value = ""
                    editIndex = null
                    AddBtn.innerText = "Add"
                    AddBtn.onclick = Add // restore default
                    storeLocalStorage()
                    rendertodo()
                }
            } else {
                // reset everything back
                todoTick.innerHTML = '<i class="fa-regular fa-circle"></i>'
                input.value = ""
                AddBtn.innerText = "Add"
                AddBtn.onclick = Add
                editIndex = null
            }
            
        })

        todoDiv.className = "todo"
        todoTick.innerHTML='<i class="fa-regular fa-circle"></i>'
        todoSpan.innerText = todos[i]

        // todoDiv.appendChild(todoTick)
        // todoDiv.appendChild(todoSpan)
        todoDiv.appendChild(btnDiv)
        
        btnDiv.appendChild(todoTick)
        btnDiv.appendChild(todoSpan)
        todoDiv.appendChild(todoDelete)
        todobox.appendChild(todoDiv)
        

    }
}
rendertodo()

function Add() {
    let inpValue = document.querySelector("#todoinput").value
    console.log(inpValue)

    if (inpValue.length < 1) {
        swal("Enter a todo First!");
        return
    }
    todos.push(inpValue)
    document.querySelector("#todoinput").value=""
    console.log(todos)
    storeLocalStorage()
    rendertodo()
}

