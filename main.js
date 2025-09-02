//select elements
let countSpan = document.querySelector(".count span")
let bullets = document.querySelector(".bullets")
let bulletsSpanContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area")
let answerArea = document.querySelector(".answer-area")
let submitButton = document.querySelector(".submit-button")
let resultsContainer = document.querySelector(".results")
let countDownElement = document.querySelector(".countdown")
//set options 
let currentIndex = 0;
let right_answers = 0;
let countDownInterval;
//get quastion from json file 
function getQuastions() {
    let myRequest = new XMLHttpRequest();
    myRequest.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            let questionObject = JSON.parse(this.responseText)
            let qCount = questionObject.length;
            //create bullets a + set questions count
            createBullets(qCount);
            //add data 
            addQuastionData(questionObject[currentIndex], qCount);
            //count down timer
            countDown(150,qCount)
            //click on submit btn
          submitButton.onclick= ()=>{
                //get right answer
                let theRightAnswer = questionObject[currentIndex].right_answer;
              //increase index
              currentIndex++;
              //check the answer
              checkAnswer(theRightAnswer, qCount)
              //empty old prev question
              quizArea.innerHTML = "";
              answerArea.innerHTML = "";
              //add question data
              addQuastionData(questionObject[currentIndex], qCount)
              //handle bullets classes
              handleBullets();
              //start countdown
              clearInterval(countDownInterval);
             //count down timer
            countDown(150,qCount)

              //show results
              showResults(qCount);

            }
        }
    }
    myRequest.open("GET", "html_questions.json", true);
    myRequest.send();
}

getQuastions();

//bullets func
function createBullets(num) {
    countSpan.innerHTML = num;
    //create span
    for (let i = 0; i < num; i++){
        let theBullet = document.createElement("span")

        //the current bullet will colered
        if (i===0) {
            theBullet.className = "on";
        }

        //append bullet to main bullet container
bulletsSpanContainer.appendChild(theBullet)
    }
}


//add data func

function addQuastionData(obj, count) {
    if (currentIndex < count) {
         //create h2 title
        let quastionTitle = document.createElement("h2")
        //create quastion text
        let questionText = document.createTextNode(obj['title']);
        //append text to h2
        quastionTitle.appendChild(questionText);
        //append the h2 to quiz area
        quizArea.appendChild(quastionTitle);

        //create  the answer
        for (let i = 1; i <= 4; i++) {
            //create main aanswer div
            let mainDiv = document.createElement("div");
            //add class to main div
            mainDiv.className = "answer";
            //create radio input
            let radioInput = document.createElement("input");
            //add type+name+id+data-attr
            radioInput.name = "questions";
            radioInput.type = "radio";
            radioInput.id = `answer_${i}`;
            radioInput.dataset.answer = obj[`answer_${i}`];
/*
            //make first opsion selected
            if (i == 1) {
                radioInput.checked = true;
            }
  */      
            //create label 
            let theLabel = document.createElement("label")
            //add for attr
            theLabel.htmlFor = `answer_${i}`;
            //create label text
            let theLabelText = document.createTextNode(obj[`answer_${i}`]);
            // add the text to label 
            theLabel.appendChild(theLabelText);
            // add input + label to the main div
            mainDiv.appendChild(radioInput);
            mainDiv.appendChild(theLabel);

            //append all divs to answer area
            answerArea.appendChild(mainDiv)
        }
    }
}

//check answer func
function checkAnswer(rAnswer,count) {

    let answers = document.getElementsByName("questions")
    let theChoosenAnswer;
    for (let i = 0; i < answers.length; i++){
        if (answers[i].checked) {
            theChoosenAnswer = answers[i].dataset.answer;
        }
    }
    
    if (rAnswer===theChoosenAnswer) {
        right_answers++;
    }
}

//hundle bullets func

function handleBullets() {
    let bulletsSpans = document.querySelectorAll(".bullets .spans span");
    let arrayOfSpans = Array.from(bulletsSpans);
    arrayOfSpans.forEach((span, index) => {
        if (currentIndex === index) {
            span.className = 'on';
        }
    })
}


//show result func
function showResults(Count) {
    let theResults;
    if (currentIndex === Count) {
        quizArea.remove();
        answerArea.remove();
        submitButton.remove();
        bullets.remove();

        if (right_answers>(Count/2)&&right_answers<Count) {
            theResults = `<span class="good">good</span>,${right_answers} from ${Count} is good `;
        } else if (right_answers === Count) {
            theResults = `<span class="perfect">perfect</span>,All answer is correct `;      
        } else {
                        theResults = `<span class="bad">bad</span>,${right_answers} from ${Count} is very bad`;

        }
        resultsContainer.innerHTML = theResults;
        resultsContainer.style.padding = '10px';
                resultsContainer.style.backgroundColor = 'white';
                resultsContainer.style.marginTop = '10px';
    }
};

//countdown func
function countDown(duration,count) {
    if (currentIndex < count) {
        let minutes, seconds;
        countDownInterval = setInterval(function () {
            minutes = parseInt(duration / 60);
            seconds = parseInt(duration % 60);
            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;
            
            countDownElement.innerHTML = `${minutes}:${seconds}`;

            if (--duration < 0) {
                clearInterval(countDownInterval);
                console.log("time is finished")
                submitButton.click();
            }
        },1000)
    }
}

