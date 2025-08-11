const img = document.getElementById('img')
const buttons = document.getElementById('buttons')
const desligar = document.getElementById('desligar')
let colorIndex = 0;

const trafficLight = (event)=>{
    turnOn[event.target.id]()
    console.log(event.target.id)
}
const nextIndex = ()=>{
    if(colorIndex < 2){
        colorIndex++
    }
    else{
        colorIndex = 0;
    }
        
}
const colorChange = ()=>{
    
    const colors = ['green', 'yellow', 'red']
    const color = colors[colorIndex]
    turnOn[color]()
    nextIndex();
    
    
}
function turnOff(){
    img.src= 'img/desligado.png'
}

const turnOn = {
    
    'red': () => img.src = 'img/vermelho.png',
    'yellow': () => img.src= 'img/amarelo.png',
    'green': ()=> img.src = 'img/verde.png',
    'automatic': () => setInterval(colorChange, 1000)
}
buttons.addEventListener('click', trafficLight)
desligar.addEventListener('click', turnOff)