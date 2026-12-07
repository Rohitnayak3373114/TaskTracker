// Select popup elements
const addTaskBtn = document.querySelector(".add-task-btn");
const popupOverlay = document.querySelector(".popup-overlay");
const closePopupBtn = document.querySelector(".close-popup");
 const WeeklyTap=document.querySelector(".weekly");
 const popupW= document.querySelector(".popup-W");
 const popupHitArea = document.querySelector(".popup-hit-area");
 const closeW=document.querySelector(".close-W");
  const popupBox= document.querySelector(".popup-box");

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
});

 WeeklyTap.addEventListener("click",function(){
    event.stopPropagation();

    popupHitArea.style.display = "block";
     popupW.style.display="block";
 });
 closeW.addEventListener("click",function(){
     popupW.style.display="none";
 });
popupW.addEventListener("click", function(event) {

    if (event.target === popupW) {
        popupW.style.display = "none";
    }

});
document.addEventListener("click", function(event) {

    if (
        !popupHitArea.contains(event.target) &&
        !WeeklyTap.contains(event.target)
    ) {
        popupW.style.display = "none";
    }

});

