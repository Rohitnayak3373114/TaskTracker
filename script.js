// Select popup elements
const addTaskBtn = document.querySelector(".add-task-btn");
const popupOverlay = document.querySelector(".popup-overlay");
const closePopupBtn = document.querySelector(".close-popup");

addTaskBtn.addEventListener("click",function(){
    popupOverlay.style.display="flex";
});
closePopupBtn.addEventListener("click",function(){
    popupOverlay.style.display="none";
});
popupOverlay.addEventListener("click",function(){
    if(event.target===popupOverlay){
        popupOverlay.style.display="none";
    }
})

