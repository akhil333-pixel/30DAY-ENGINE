document.addEventListener("DOMContentLoaded", function(){

let add = document.querySelector(".fa-solid.fa-plus");
let s2 = document.querySelector(".section2");
let todo = document.querySelector(".todo");
let todoadd = document.querySelector(".todoadd");
let todoaddinput = document.querySelector(".todoaddinput");
let tdbtn = document.querySelector(".tdbtn");
let tdcross = document.querySelector(".fa-solid.fa-xmark");
let ul1 = document.querySelector(".ul1");
let s3 = document.querySelector(".section3");
let s1menu = document.querySelector(".fa-solid.fa-bars");
let s3menu = document.querySelector("#s3menu");
let s3addprj = document.querySelector("#s3addprj");
let s4 = document.querySelector(".section4");
let s4prjname = document.querySelector("#s4prjname");
let s4prjdays = document.querySelector("#s4prjdays");
let s4prjadd = document.querySelector("#s4prjadd");

let today = new Date().toISOString().split("T")[0];
console.log(today);
let list;
let tditagbox;
let tditagcross;
let inputprjadd;
let prjdaycount;
let prjparent;
let prjname;
let count;







add.addEventListener("click", function(dets){
    todoadd.style.display = "flex";
})


tdcross.addEventListener("click", function(){
    todoadd.style.display = "none";
})

function save_to_localstorage(newtask){
    if(localStorage.getItem("tasks") == null){
        let data = [];
        data.push(newtask);
        let storage = JSON.stringify(data);
        localStorage.setItem("tasks", storage)
    }
    else{
        let data = localStorage.getItem("tasks");
        data = JSON.parse(data);
        data.push(newtask);
        localStorage.setItem("tasks", JSON.stringify(data));

    }
}


function save_completed_to_localstorage(newtask){
    if(localStorage.getItem("completedtasks") == null){
        let data = [];
        data.push(newtask);
        let storage = JSON.stringify(data);
        localStorage.setItem("completedtasks", storage)
    }
    else{
        let data = localStorage.getItem("completedtasks");
        data = JSON.parse(data);
        data.push(newtask);
        localStorage.setItem("completedtasks", JSON.stringify(data));

    }
}

function save_count_to_localstorage(){
    if(localStorage.getItem("count") === null){
        let storage = JSON.stringify(1);
        localStorage.setItem("count", storage)
    }
    else{
        let data = localStorage.getItem("count");
        localStorage.removeItem("count");
        data = JSON.parse(data);
        data = data + 1;
        localStorage.setItem("count", JSON.stringify(data));

    }
}

function save_project_to_localstorage(newtask){
    count = localStorage.getItem("count");
    count = JSON.parse(count);
    if(localStorage.getItem(`prjdata${count}`) == null){
        let data = [];
        data.push(newtask);
        let storage = JSON.stringify(data);
        localStorage.setItem(`prjdata${count}`, storage)
    }
    else{
        let data = localStorage.getItem(`prjdata${count}`);
        data = JSON.parse(data);
        data.push(newtask);
        localStorage.setItem(`prjdata${count}`, JSON.stringify(data));
    }
}

function save_days_to_localstorage(newtask){
    let storage =`${prjdaycount}${prjname}`;
    console.log(storage);
        if(localStorage.getItem(storage) == null){
        let data = [];
        data.push(newtask);
        let storage2 = JSON.stringify(data);
        localStorage.setItem(storage, storage2)
        }

        else{
            let data = localStorage.getItem(storage);
            data = JSON.parse(data);
            data.push(newtask);
            localStorage.setItem(storage, JSON.stringify(data));
    }   
    
}


//TODO UL LIST 
function list_appear(){
    if(localStorage.getItem("tasks") != null){
        let data = JSON.parse(localStorage.getItem("tasks"));
        for(j = 0; j < data.length; j++){
            list = document.createElement("li");
            tditagbox = document.createElement("i");
            tditagcross = document.createElement("i");
            tditagbox.className = "fa-regular fa-square";
            tditagcross.className = "fa-solid fa-xmark";
            list.innerText = data[j];
            ul1.appendChild(list);
            list.appendChild(tditagbox);
            list.appendChild(tditagcross);
        }
    }


    if(localStorage.getItem("completedtasks") != null){ 
        let data = JSON.parse(localStorage.getItem("completedtasks"));
        for(j = 0; j < data.length; j++){
            list = document.createElement("li");
            tditagbox = document.createElement("i");
            tditagcross = document.createElement("i");

            tditagbox.className = "fa-regular fa-square";
            tditagcross.className = "fa-solid fa-xmark";
            let itag = document.createElement("i");
            itag.className = "fa-solid fa-check";
            list.innerText = data[j];
            ul1.appendChild(list);
            list.appendChild(tditagbox);
            list.appendChild(tditagcross);
            list.appendChild(itag);
        } 
       

    }
    
    let count2 = JSON.parse(localStorage.getItem("count"));
    for(i = 1 ; i <= count2; i++){
        console.log(`prjdata${i}`);
        if(localStorage.getItem(`prjdata${i}`) != null){ 
            let data = JSON.parse(localStorage.getItem(`prjdata${i}`));
            let project = document.createElement("div");
            project.classList.add("project");
            let h3 = document.createElement("h3");
            h3.innerText = data[0];
            let ul2 = document.createElement("ul");
            ul2.classList.add("ul2");
            for(j = 1; j < data.length; j++){
                let li = document.createElement("li");
                let span = document.createElement("span")
                let itag = document.createElement("i");
                let itag1 = document.createElement("i");
                itag.className = "fa-solid fa-plus";
                itag1.className ="fa-solid fa-angle-down";
                itag.classList.add("prjplus");
                span.innerText = `Day${j}`;
                li.appendChild(span);
                li.appendChild(itag);
                li.appendChild(itag1);
                ul2.appendChild(li);
    }
            project.appendChild(h3);
            project.appendChild(ul2);
            s2.appendChild(project);
    }
    else{
        console.log("error45");
    }
}
}

tdbtn.addEventListener("click", function(dets){
    save_to_localstorage(todoaddinput.value);
    todoaddinput.value = "";
    list = document.createElement("li");
    tditagbox = document.createElement("i");
    tditagcross = document.createElement("i");
    tditagbox.className = "fa-regular fa-square";
    tditagcross.className = "fa-solid fa-xmark";
    let data = JSON.parse(localStorage.getItem("tasks"));
    let last = data.length - 1;
    list.innerText = data[last];
    ul1.appendChild(list);
    list.appendChild(tditagbox);
    list.appendChild(tditagcross);
    
})

list_appear()


ul1.addEventListener("click",function(dets){
    if(dets.target.className == "fa-solid fa-xmark"){
        let list3 = dets.target.parentElement;
        let list2 = dets.target.parentElement.innerText; 
        let data = JSON.parse(localStorage.getItem("tasks"));
        let cmpdata = JSON.parse(localStorage.getItem("completedtasks"));
        for(i = 0; i< data.length; i++){
            if(list2 === data[i]){
                data.splice(i,1);
            }
        }
            for(i = 0; i< cmpdata.length; i++){
            if(list2 === cmpdata[i]){
                cmpdata.splice(i,1);
            }
        }
        localStorage.removeItem("tasks");
        data = JSON.stringify(data);
        cmpdata = JSON.stringify(cmpdata);
        localStorage.setItem("tasks", data);
        localStorage.setItem("completedtasks", cmpdata);
        ul1.removeChild(list3);
        }

    if(dets.target.className == "fa-regular fa-square"){
        let list = dets.target.parentElement;
        let listval = list.innerText;
        let itag = document.createElement("i");
        itag.className = "fa-solid fa-check";
        list.appendChild(itag);
        save_completed_to_localstorage(listval);
        let data = JSON.parse(localStorage.getItem("tasks"));
        for(i = 0; i< data.length; i++){
        if(listval === data[i]){
            data.splice(i,1);
        }
    }
    localStorage.removeItem("tasks");
    data = JSON.stringify(data);
    localStorage.setItem("tasks", data);
}
    
})


//SECTION 3
s1menu.addEventListener("click", function(){
    s3.style.display = "flex";
})

s3menu.addEventListener("click", function(){
    s3.style.display = "none";
})


s3addprj.addEventListener("click", function(){
    s4.style.display = "flex";
    s3.style.display = "none";
    // todo.style.display ="none";
})

//SECTION 4 
s4prjadd.addEventListener("click", function(dats){
    let today = new Date();
    let namevalue = s4prjname.value;
    save_count_to_localstorage();
    save_project_to_localstorage(namevalue);
    let daysvalue = s4prjdays.value; 
    let project = document.createElement("div");
    project.classList.add("project");
    let h3 = document.createElement("h3");
    h3.innerText = namevalue;
    let ul2 = document.createElement("ul");
    ul2.classList.add("ul2");
    for(i = 1; i <= daysvalue; i++){
        save_project_to_localstorage(`Day${i}`);
        let li = document.createElement("li");
        let span = document.createElement("span");
        let itag = document.createElement("i");
        let itag1 = document.createElement("i");
        itag.className = "fa-solid fa-plus"
        itag1.className = "fa-solid fa-angle-down"
        itag.classList.add("prjplus");
        span.innerText = `Day${i}`;
        li.appendChild(span);
        li.appendChild(itag);
        li.appendChild(itag1);
        ul2.appendChild(li);
    }
    project.appendChild(h3);
    project.appendChild(ul2);
    s2.appendChild(project);
    save_project_to_localstorage(today);
})

let ul2 = document.querySelectorAll(".ul2");

function prjdays_appear(){
    if(localStorage.getItem(`${prjdaycount}${prjname}`) != null){
        let data = JSON.parse(localStorage.getItem(`${prjdaycount}${prjname}`));
        let prjdaydata = document.createElement("div");
        prjdaydata.className = "prjdaydata";
        // prjdaydata.style.backgroundColor = 
        for(j = 0; j < data.length; j++){
            list = document.createElement("li");
            let itagbox = document.createElement("i");
            let itagcross = document.createElement("i");
            itagbox.className = "fa-regular fa-square";
            itagcross.className = "fa-solid fa-xmark";
            itagcross.style.color = "red"
            list.innerText = data[j];
            prjparent.appendChild(prjdaydata);
            prjdaydata.appendChild(list);
            list.appendChild(itagbox);
            list.appendChild(itagcross);
        }
    }
}


// PROJECT LOGIC
ul2.forEach(function(items){
    items.addEventListener("click", function(dets){
        if(dets.target.className == "fa-solid fa-plus prjplus"){
            let li = dets.target.parentElement;
            prjname = dets.target.parentElement.parentElement.parentElement.firstChild.innerText;
            let button = document.createElement("button");
            inputprjadd = document.createElement("input");
            inputprjadd.classList.add("prjaddinput");
            button.classList.add("prjaddbtn");       
            button.innerText = "add";
            li.appendChild(inputprjadd);
            li.append(button);
        }
        
        if(dets.target.className == "prjaddbtn"){
            console.log(prjname);
            let parent = dets.target.parentElement;
            prjdaycount = parent.firstChild.innerText;
            let val = inputprjadd.value;
            prjparent = dets.target.parentElement;
            prjdaycount = prjparent.firstChild.innerText;
            inputprjadd.value = "";
            save_days_to_localstorage(val);
        }

        if(dets.target.className == "fa-solid fa-angle-down"){
            let up = document.createElement("i");
            up.className = "fa-solid fa-angle-up";
            prjparent = dets.target.parentElement;
            prjparent.appendChild(up);
            prjname = dets.target.parentElement.parentElement.parentElement.firstChild.innerText;
            prjdaycount = prjparent.firstChild.innerText;
            prjdays_appear();
            dets.target.remove();

        }

        if(dets.target.className == "fa-solid fa-angle-up"){
            let down = document.createElement("i");
            let project = dets.target.closest(".project");
            let dayData = project.querySelectorAll(".prjdaydata");
            dayData.forEach(function(items){
                items.style.display = "none";
            })
                down.className = "fa-solid fa-angle-down";
                prjparent = dets.target.parentElement;
                prjparent.appendChild(down);
                dets.target.remove();
        }

        
        if(dets.target.className == "fa-solid fa-xmark"){
            let data = JSON.parse(localStorage.getItem(`${prjdaycount}${prjname}`));
            let list2 = dets.target.parentElement.innerText;
            let list3 = dets.target.parentElement;
            let list4 = dets.target.parentElement.parentElement;
            
            for(i = 0; i< data.length; i++){
                if(list2 === data[i]){
                    data.splice(i,1);
                }
            }
            
            localStorage.removeItem(`${prjdaycount}${prjname}`);
            data = JSON.stringify(data);
            localStorage.setItem(`${prjdaycount}${prjname}`, data);
            list4.removeChild(list3);    
            }
        
        
    if(dets.target.className == "fa-regular fa-square"){
        let list = dets.target.parentElement;
        list.removeChild(dets.target)
        let listval = list.innerText;
        let itag = document.createElement("i");
        itag.className = "fa-solid fa-check";
        list.appendChild(itag);
        // // save_completed_to_localstorage(listval);
        // let data = JSON.parse(localStorage.getItem("tasks"));
        // for(i = 0; i< data.length; i++){
        // if(listval === data[i]){
        //     data.splice(i,1);
        // }
        }   
        

    })  
})



//AUTOMATED TODO LIST
function automated_list(){
    let count = JSON.parse(localStorage.getItem("count"));
    let prjdaycount; 
    let daydata; 
    for(let i = 1 ; i <= count; i++){
        let data = JSON.parse(localStorage.getItem(`prjdata${i}`));
        if(data != null){
            let date = data[data.length-1]
            let savedDate = new Date(date);
            let currentDay =Math.floor((new Date() - new Date(savedDate)) / (1000 * 60 * 60 * 24)) + 1;
            console.log(currentDay);
            let mainDay = `Day${currentDay}`
            console.log(date)
            for(let j = 1; j < data.length; j++){
                let prjname = data[0];
                prjname = prjname.toUpperCase();
                prjdaycount = data[j];
                if (prjdaycount === mainDay){
                    daydata = JSON.parse(localStorage.getItem(`${prjdaycount}${prjname}`));
                    if(daydata !== null){
                        console.log(daydata);
                        for(let k = 0;k < daydata.length; k++){
                            let bool = true;
                            let data = JSON.parse(localStorage.getItem("tasks"));
                            for(let m = 0; m < data.length; m++){
                                if(data[m] === daydata[k]){
                                    bool = false;
                                }
                            }
                            if(bool){
                            save_to_localstorage(daydata[k]);
                            }
                        }
                }
            // console.log(daydata);
            // console.log(prjname);
            // console.log(`${prjdaycount}${prjname}`);
            // console.log(prjdaycount);
        }
    }



    }
}
}

automated_list();




// localStorage.clear();
// localStorage.setItem("count", 3);



})
