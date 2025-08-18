const nosem=document.getElementById("jerusalem");
nosem.addEventListener("mouseover",function(){
    nosem.style.color="greenyellow";
    nosem.style.fontSize="50px";
    nosem.style.textAlign="center";
})
nosem.addEventListener("mouseout",function(e){
    e.currentTarget.style.color="orangered"
    nosem.style.fontSize="50px";
    nosem.style.textAlign="center";
})


