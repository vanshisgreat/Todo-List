const arr=[
  
]
function add(){

    const val=document.querySelector(".input").value;
    const date=document.querySelector(".todo").value;
    if (!val && !date) {
  alert("enter input and date");
  return;
}

if (!val) {
  alert("enter input");
  return;
}

if (!date) {
  alert("enter date");
  return;
}

    arr.push({
        input:val,
        date:date
     });
    
    inserttodo();
  document.querySelector(".input").value='';
    inserttodo();
  document.querySelector(".todo").value='';
  

}
function inserttodo(){
    const container=document.querySelector(".listed");
  
    container.innerHTML="";
  
    for(let i=0;i<arr.length;i++){
        
        let val=arr[i].input;
       let date=arr[i].date;
      
       
       const row = document.createElement("div");
       row.classList.add("todo-row");

        const p=document.createElement("p");
        p.classList.add("para");
        p.innerText=` ${val}  `;
         
        const p1=document.createElement("p");
         p1.classList.add("para1");
          p1.innerText=`  ${date} `;

        const button=document.createElement("button");
        button.classList.add("button2");
         button.innerText="Delete";
        
        button.addEventListener("click",() =>{arr.splice(i,1);
            inserttodo();
        });
       
       row.appendChild(p);
row.appendChild(p1);
row.appendChild(button);

container.appendChild(row);

    }
    
}