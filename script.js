const questions = [
    { q: "شو أكتر حيوان بيحب النوم؟", answers: ["القطة 🐱", "الأسد 🦁", "الكلب 🐶", "الكوالا"], correct: 3 },
    { q: "اذا كنت جوعان كتير، شو بتعمل؟", answers: ["باكل خيارة 🥒", "بطلب شاورما 🌯", "بنام", "ببكي 😭"], correct: 1 },
    { q: "شو لون السماء بالليل؟", answers: ["وردي 🎀", "أسود 🌌", "أخضر", "أصفر"], correct: 1 },
    { q: "كم رجل للعنكبوت؟", answers: ["4", "6", "8 🕷️", "100"], correct: 2 },
    { q: "شو بتحكي لما حدا يعطس؟", answers: ["صحتين", "يرحمكم الله", "باي", "وين رايح؟"], correct: 1 },
    { q: "شو عاصمة الأردن؟", answers: ["إربد", "عمّان 🇯🇴", "الزرقاء", "العقبة"], correct: 1 },
    { q: "كم يوم في الأسبوع؟", answers: ["5", "6", "7", "10"], correct: 2 },
    { q: "شو أسرع حيوان؟", answers: ["السلحفاة 🐢", "الفهد 🐆", "الأرنب 🐰", "أنا لما أسمع جرس الفرصة 😂"], correct: 1 },
    { q: "شو لون الموز؟", answers: ["أزرق", "أصفر 🍌", "أحمر", "وردي"], correct: 1 },
    { q: "شو بتعمل أول ما تصحى؟", answers: ["بغسل وجهي", "بمسك التلفون 📱", "برجع أنام", "باكل"], correct: 1 },
    { q: "كم عدد ألوان قوس قزح؟", answers: ["5", "6", "7 🌈", "9"], correct: 2 },
    { q: "شو أكتر مادة بتحبها؟", answers: ["رياضيات", "عربي", "فرصة 😂", "علوم"], correct: 2 },
    { q: "وين بيعيش البطريق؟", answers: ["بالصحراء", "بالقطب الجنوبي 🐧", "بالغابة", "بالبيت"], correct: 1 },
    { q: "شو صوت القطة؟", answers: ["هو هو", "مياو 🐱", "مووو", "قاق"], correct: 1 },
    { q: "شو بتشرب لما تعطش؟", answers: ["عصير", "مي 💧", "كولا", "حليب"], correct: 1 }
];

let score = 0;
const quizDiv = document.getElementById("quiz");

questions.forEach((item, qIndex) => {
    let block = document.createElement("div");
    block.className = "question-block";
    block.innerHTML = `<h2>${qIndex + 1}. ${item.q}</h2>`;
    item.answers.forEach((ans, aIndex) => {
        let btn = document.createElement("button");
        btn.textContent = ans;
        btn.className = "answer-btn";
        btn.onclick = () => {
            let allBtns = block.querySelectorAll(".answer-btn");
            allBtns.forEach(b => b.disabled = true);
            if (aIndex === item.correct) { btn.classList.add("correct"); score++; }
            else { btn.classList.add("wrong"); allBtns[item.correct].classList.add("correct"); }
        };
        block.appendChild(btn);
    });
    quizDiv.appendChild(block);
});

document.getElementById("finish-btn").onclick = () => {
    let resultDiv = document.getElementById("result");
    resultDiv.classList.remove("hidden");
    document.getElementById("score-text").textContent = "جبت " + score + " من " + questions.length + " صح!";
    let funny = "";
    if (score === questions.length) funny = "لقد فزت! 🎉🏆 واااو عبقري!";
    else if (score >= 10) funny = "لقد فزت! 🎉 شطور! كمل هيك 😍";
    else if (score >= 5) funny = "لقد فزت! 🎉 برافو عليك!";
    else funny = "لقد فزت! 🎉 جرب مرة تانية عشان تجيب أكتر 😂❤️";
    document.getElementById("funny-text").textContent = funny;
    resultDiv.scrollIntoView({ behavior: "smooth" });
};