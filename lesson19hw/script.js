const red=document.querySelector('#red')
const green=document.querySelector('#green')
const white=document.querySelector('#white')

red.addEventListener('change',()=>{
    document.body.style.backgroundColor = "red";

})
green.addEventListener('change',()=>{
    document.body.style.backgroundColor = "green";

})
white.addEventListener('change',()=>{
    document.body.style.backgroundColor = "white";
})

const nameInput=document.querySelector('#name-input')
const nameOutput=document.querySelector('#name-output')

nameInput.addEventListener('input',()=>{
    nameOutput.textContent=nameInput.value || 'незнайомець'
})

const fontSizeControl = document.querySelector('#font-size-control');
const text = document.querySelector('#text');
text.style.fontSize = fontSizeControl.value + 'px';
fontSizeControl.addEventListener('input', () => {
  text.style.fontSize = fontSizeControl.value + 'px';
});
