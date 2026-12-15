// Select popup elements
const addTaskBtn = document.querySelector(".add-task-btn");
const popupOverlay = document.querySelector(".popup-overlay");
const closePopupBtn = document.querySelector(".close-popup");
 const WeeklyTap=document.querySelector(".weekly");
 const popupW= document.querySelector(".popup-W");
 const popupHitArea = document.querySelector(".popup-hit-area");
 const closeW=document.querySelector(".close-W");
  const popupBox= document.querySelector(".popup-box");
  const MonthlyTap = document.querySelector(".Monthly");
const popupM = document.querySelector(".popup-M");
const closeM = document.querySelector(".close-M");
const popupHitAreaM = document.querySelector(".popup-hit-area-M");




addTaskBtn.addEventListener("click",function(){
    popupOverlay.style.display="flex";
    popupOverlay.style.transition="0.2s ease";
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
      popupHitAreaM.style.display = "none";
    popupM.style.display = "none";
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
MonthlyTap.addEventListener("click", function(event) {

    event.stopPropagation();
     popupHitAreaM.style.display = "block";

    popupM.style.display = "flex";
    popupHitArea.style.display = "none";
    popupW.style.display = "none";

});

closeM.addEventListener("click", function() {

    popupM.style.display = "none";

});
popupM.addEventListener("click", function(event) {

    if (event.target === popupM) {
        popupM.style.display = "none";
    }

});

