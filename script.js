/*--Clock Part Start--*/ 
let clock = document.getElementById("clock");


setInterval(() => {
    let date = new Date();
    let currentTime = date.toLocaleTimeString();
    clock.innerHTML = currentTime;
}, 1000);
/*--Clock Part End--*/

/*--Stopwatch Part Start--*/ 
let watch = document.getElementById("watch");
let count = 0;
let interval;
function s1Watch() {
    clearInterval(interval);
    interval = setInterval(() => {
        count++;
        watch.innerHTML = count;
    }, 100);
}

function s2Watch() {
    clearInterval(interval);
}

function rWatch() {
            clearInterval(interval);
            count = 0;
            watch.innerHTML = count;
}
/*--Stopwatch Part End--*/ 

/*--Counter Part Start--*/ 
Array.from(document.querySelectorAll(".counter")).map(counter => {
    let start = 0;
    let target = counter.dataset.number;
    let timer = setInterval(() => {
        counter.innerHTML = ++start;
        if (start == target) clearInterval(timer);
    }, 20);
});
/*--Counter Part End--*/ 