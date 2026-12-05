// Select popup elements
const addTaskBtn = document.querySelector(".add-task-btn");
const popupOverlay = document.querySelector(".popup-overlay");
const closePopupBtn = document.querySelector(".close-popup");
 const WeeklyTap=document.querySelector(".weekly");
 const popupW= document.querySelector(".popup-W");
 const closeW=document.querySelector(".close-W");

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

 WeeklyTap.addEventListener("click",function(){
     popupW.style.display="block";
 });
 closeW.addEventListener("click",function(){
     popupW.style.display="none";
 })
