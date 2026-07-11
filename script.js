const icons = [
    "💄","💍","🎀","👜","💅","🌸","✨","👑"
];

const prizes = [
    { text:"2% OFF", chance:50 },
    { text:"5% OFF", chance:35 },
    { text:"15% OFF", chance:13 },
    { text:"20% OFF", chance:2 }
];

const reels = [
    document.getElementById("reel1"),
    document.getElementById("reel2"),
    document.getElementById("reel3")
];

const spinBtn = document.getElementById("spinBtn");
const popup = document.getElementById("popup");
const prizeText = document.getElementById("prizeText");

const STORAGE_KEY = "beauty_spin_used";

let spinning = false;

//--------------------
// إنشاء الإيموجيات
//--------------------

function generateIcons(){

    reels.forEach(reel=>{

        let html="";

        for(let i=0;i<35;i++){

            html += `<div class="symbol">${
                icons[Math.floor(Math.random()*icons.length)]
            }</div>`;

        }

        reel.innerHTML = html;

        reel.style.transition = "none";
        reel.style.transform = "translateY(0px)";

    });

}

generateIcons();

//--------------------
// هل استعمل المحاولة؟
//--------------------

if(localStorage.getItem(STORAGE_KEY)){

    spinBtn.disabled = true;
    spinBtn.innerHTML = "USED";

}

//--------------------
// اختيار الجائزة
//--------------------

function choosePrize(){

    let random = Math.random()*100;

    let total = 0;

    for(const prize of prizes){

        total += prize.chance;

        if(random <= total){

            return prize;

        }

    }

    return prizes[0];

}

//--------------------
// SPIN
//--------------------

spinBtn.onclick = ()=>{

    if(spinning) return;

    if(localStorage.getItem(STORAGE_KEY)){

        alert("You already used your free spin.");

        return;

    }

    spinning = true;

    spinBtn.disabled = true;

    const prize = choosePrize();

    reels.forEach((reel,index)=>{

        const pos = Math.floor(Math.random()*22)+12;

        reel.style.transition =
        `${2.5 + index*0.4}s cubic-bezier(.15,.85,.2,1)`;

        reel.style.transform =
        `translateY(-${pos*120}px)`;

    });

    setTimeout(()=>{

        reels.forEach(reel=>{

            reel.innerHTML = `
                <div class="symbol prize">
                    ${prize.text}
                </div>
            `;

            reel.style.transition = ".4s";
            reel.style.transform = "translateY(0px)";

        });

        prizeText.innerHTML = prize.text;

        popup.style.display = "flex";

        localStorage.setItem(STORAGE_KEY,"true");

        spinBtn.innerHTML = "USED";

    },3800);

};

//--------------------
// Close Popup
//--------------------

function closePopup(){

    popup.style.display = "none";

    spinning = false;

}