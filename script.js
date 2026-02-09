let accordian = document.querySelectorAll(".ac");

accordian.forEach((ac, index) => {
    let head = ac.querySelector(".header");
    let des = ac.querySelector(".des");
    let icon = ac.querySelector(".header>i");
    
    head.addEventListener("click", () => {
        ac.classList.toggle("open");

        if(ac.classList.contains("open")){
            des.style.height = `${des.scrollHeight}px`;
            icon.setAttribute("class", "ri-subtract-fill");
        }else{
            des.style.height = "0px";
            icon.setAttribute("class", "ri-add-fill");
        }
        close(index);        
    })

})


function close(ind){
    accordian.forEach((item, index2) => {
        if(ind != index2){
            item.classList.remove("open");

            let des = item.querySelector(".des");
            des.style.height = "0px";
            let icon = item.querySelector(".header>i");
            icon.setAttribute("class", "ri-add-fill");
        }        
    })
}