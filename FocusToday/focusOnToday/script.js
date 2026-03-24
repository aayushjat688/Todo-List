const inputFields = document.querySelectorAll('.js-goal-input')
let noOfCheckd = 0;
const checkBoxList = document.querySelectorAll('.custom-checkbox')
// console.log(checkBoxList)
let error = document.querySelector('.error-lable')
let progressBar = document.querySelector('progress-bar')
let progressValue = document.querySelector('.progress-value')
let progressValueSpan = document.querySelector('.progress-value-span')
const progressLabel = document.querySelector('.progress-label')
const quote = document.querySelector('.quote')

const allGoals = JSON.parse(localStorage.getItem('allGoals')) ||  {
    first:{
        name: '',
        Completed:false
    },
    second:{
        name: '',
        Completed:false
    },
    third:{
        name: '',
        Completed:false
    }
};

let completedGoalsCount = Object.values(allGoals).filter((goal)=>{
    return goal.Completed;
}).length
// console.log(completedGoalsCount);
     progressValueSpan.innerHTML = `${completedGoalsCount}/3 Completed`
     progressValue.style.width = `${(completedGoalsCount/3)*100}%`
     lableMotivate();
// console.log(completedGoalsCount);




checkBoxList.forEach((checkbox)=>{
    checkbox.addEventListener('click',(e)=>{
        const allFieldsFilled = [...inputFields].every((input)=>{
        return input.value;
        })
        if(allFieldsFilled){
        checkbox.parentElement.classList.toggle('completed')
         const inputId = checkbox.nextElementSibling.id
        //  console.log(inputId);
         allGoals[inputId].Completed = !allGoals[inputId].Completed

            completedGoalsCount = Object.values(allGoals).filter((goal)=>{
    return goal.Completed;
}).length
lableMotivate()

        progressValue.style.width = `${(completedGoalsCount/3)*100}%`
             progressValueSpan.innerHTML = `${completedGoalsCount}/3 Completed`

         localStorage.setItem('allGoals',JSON.stringify(allGoals))
        //  console.log(allGoals);
        }else{
            error.classList.add('show-error')
        }
    })  
})

inputFields.forEach((input)=>{

    // console.log(allGoals[input.id]);
    input.value = allGoals[input.id].name

    if(allGoals[input.id].Completed){
        input.parentElement.classList.add('completed')
    }

    input.addEventListener('focus',()=>{
        error.classList.remove('show-error')
    })
    input.addEventListener('input',(e)=>{
        
         if(allGoals[input.id].Completed){
        input.value = allGoals[input.id].name;
        return;
    }

        allGoals[e.target.id] = {
            name: e.target.value,
            Completed: false
        }
        localStorage.setItem('allGoals',JSON.stringify(allGoals)); 
        // console.log(allGoals);
    })
})

function lableMotivate(){
    if(completedGoalsCount === 0){
        progressLabel.innerHTML = `Raise the bar by completing your goals!`;
    }
else if(completedGoalsCount === 1){
        progressLabel.innerHTML = `Well begun is half done!`
     }else if(completedGoalsCount === 2){
    progressLabel.innerHTML = `Just a step away, keep going!`
     }else if(completedGoalsCount === 3){
        progressLabel.innerHTML=`Whoa! You just completed all the goals, time for chill:D`
       
     }
}