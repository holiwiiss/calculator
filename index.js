const txtOperation = document.querySelector('#actual-operation');
const arrayOperation = []
let stringOperation = ''

function renderTxtValue(){
    if(stringOperation.length ===0){
        txtOperation.textContent = '0'
    }else{
        txtOperation.textContent = stringOperation
    }
}

function resetOperation(){
    arrayOperation.length = 0
    stringOperation = ''
    renderTxtValue()
}

function getNumber(number){
    let numberInt = parseInt(number,10)
    arrayOperation.push(numberInt)
    stringOperation += `${number}`
    renderTxtValue()
}

function getSimbol(simbol, displaySimbol){
    if(typeof arrayOperation[arrayOperation.length-1] === 'number'){
        arrayOperation.push(simbol)
        stringOperation += `${displaySimbol}`
        console.log('ha entrado')
    }else{
        arrayOperation[arrayOperation.length-1] = simbol
        let total = ''
        for( i = 0; i<arrayOperation.length; i++){
            total += arrayOperation[i]
        }
        stringOperation = total
        console.log('nanai')
    }
    
    renderTxtValue()
}


function calculateTotal(){
    console.log(arrayOperation)
    let total = ''
    for( i = 0; i<arrayOperation.length; i++){
        total += arrayOperation[i]
    }
    let totaloperation  = 0
    totaloperation = math.evaluate(total)
    console.log(totaloperation)
    console.log(total)

}