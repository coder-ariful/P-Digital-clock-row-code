
let hr = document.querySelector('#hrs');
let mn = document.querySelector('#min');
let sc = document.querySelector('#sec');

setInterval(() => {
    let day = new Date();
    let hh = day.getHours() * 30;
    let mm = day.getMinutes() * 6;
    let ss = day.getSeconds() * 6;

    hr.style.transform = `rotateZ(${hh + (mm / 12)}deg)`;
    mn.style.transform = `rotateZ(${mm + (ss / 60)}deg)`;
    sc.style.transform = `rotateZ(${ss}deg)`

    // for Digital Clock
    let hours = document.getElementById('hours');
    let minutes = document.getElementById('minutes');
    let second = document.getElementById('second');
    let ampm = document.getElementById('ampm');

    let h = new Date().getHours(); 
    let m = new Date().getMinutes(); 
    let s = new Date().getSeconds(); 
    
    let am = h >= 12 ? "PM" : "AM";
    //  Convert 24 Hrs to 12 Hrs Clock
    if(h > 12) {
        h = h - 12;
    }

    
    // let clock_12_hours = h >= 12 ? h - 12 : h
    // hours.innerHTML = clock_12_hours;
    
    hours.innerHTML = h;
    minutes.innerHTML = m;
    second.innerHTML = s;
    ampm.innerHTML = am

},10)

