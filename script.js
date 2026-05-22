let btn=document.getElementById("add");
let inp=document.getElementById("inp");
let boxes=document.querySelectorAll('.box');
let drag=null;
btn.onclick=function(){
    if(inp.value != ''){
        boxes[0].innerHTML +=`
        <p class='item' draggable="true">${inp.value}</p>  `
        inp.value='';

    }
    dragItem();
}
function dragItem(){
    let item =document.querySelectorAll(".item");
    item.forEach(item=>{
        item.addEventListener('dragstart',function(){
            console.log('dragstart');
            drag=item;
            item.style.opacity='0.6'
        })
        item.addEventListener('dragend',function(){
            console.log('drag start');
            drag=null;
            item.style.opacity='1'
        })
boxes.forEach(box => {

    box.addEventListener('dragover', function(e) {
        e.preventDefault();

        box.style.backgroundColor = 'rgba(0,0,0,0.2)';
    });

    box.addEventListener('dragleave', function() {

        box.style.backgroundColor = 'rgba(255,255,255,0.65)';
    
    });
    box.addEventListener("drop" ,function (){
        box.append(drag);
        box.style.backgroundColor = 'rgba(255,255,255,0.65)'; 
    })

});

    })
}
