//  let countDateTime = new Date('November 29, 2025 12:00:00').getTime();
// let a = setInterval(function(){
//     let now = new Date().getTime();
//     let difference = countDateTime - now;

//     let days = Math.floor(differnece / (1000*60*60*24));
//     let hours = Math.floor((difference % (1000*60*60*24)) / (1000*60*60));
//     let minutes = Math.floor((difference % (1000*60*60)) / (1000*60));
//     let seconds = Math.floor((difference % (1000*60)) / 1000);

//     document.getElementById("timer").innerHTML = days + "DAYS | " + hours + "h : " + minutes + "m : " + seconds + "s";

//     if (difference < 0) {
//         clearInterval(a);
//         document.getElementById("timer").innerHTML = "Birthday Expire";
//     }
// });
const time_left = document.getElementById("time_left");

const second = 1000;
const minute = second * 60;
const hour = minute * 60;
const day = hour * 24;

const today = new Date();
let birthday = new Date();

let clearTime;

function sa() {
  let dMonth = document.querySelector(".month");
  let dDate = document.querySelector(".date");
  let dYear = document.querySelector(".year");

  birthday.setDate(dDate.value);
  birthday.setFullYear(dYear.value);
  birthday.setMonth(dMonth.value - 1);

  clearTime = setInterval(countDown, 1000);
}

function countDown() {
  const today = new Date();
  const timespan = birthday - today;
  if (timespan <= -day) {
    time_left.innerHTML = "hope you had a wornderfull birthday";
    clearInterval(clearTime);
    return;
  }
  if (timespan <= 0) {
    time_left.innerHTML = "happy birthday!!";
    clearInterval(clearTime);
    return;
  }

  const days = Math.floor(timespan / day);
  const hours = Math.floor((timespan % days) / hour);
  const minutes = Math.floor((timespan % hour) / minute);
  const seconds = (timespan % minute) / second;

  time_left.innerHTML = `D:<span>${days}</span> H:<span>${hours}</span> M:<span>${minutes}</span> S:<span>${seconds}</span>`;
}