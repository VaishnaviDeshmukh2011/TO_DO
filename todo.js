let todo = [];

let req = prompt("enter your request");

while(true){
    if(req == "quit"){
        console.log("quitting to do app");
        break;
    }
    if(req == "list"){
        console.log("------------");
        for(let i = 0;i<todo.length;i++){
            console.log(i,todo[i]);
        }
        
        console.log("------------");
    }else if(req == "add"){
        let add = prompt("enter task to be added:");
        todo.push(add);
        console.log("task added");
    }else if(req == "delete"){
        let indx = prompt("enter the task number to be deleted:");
        todo.splice(indx,1);
        console.log("task deleted");
    }else{
        console.log("incorrect task");
        break;
    }
    req = prompt("enter your request");//req me likha hi padega nahi toh ak hi hoga run infinite times.

}