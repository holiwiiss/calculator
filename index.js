const txtResult = document.querySelector('#actual-operation');
const txtOperation = document.querySelector('#all-operation-memory');
const arrayOperation = [] //Array de numeros INT y simbolos STRING
const arrayDisplay = []
let isNumberComplete = true
let isCalculated = false

function renderTxtValue(){

    if(arrayDisplay.length ===0){
        txtResult.textContent = '0'
        return 
    }

    txtResult.textContent = getTxtDisplay()

}

//recorrer el arrayDisplay para mostrarlo
function getTxtDisplay(){
    let operation = ''
    arrayDisplay.forEach(function(element, index) {
            if(element === "*"){
                operation += 'x'
            }else if(element === '.'){
                operation += ','
            }else{
                operation += element
            }
    });
    return operation
}

// para resetear todo
function resetOperation(){

    txtOperation.textContent = ''
    arrayOperation.length = 0
    arrayDisplay.length = 0
    isNumberComplete = true
    isCalculated = false

    renderTxtValue()
}

function getNumber(number){

    if(isCalculated){
        isCalculated = false
        resetOperation()
    }

    txtOperation.textContent = ''

    let completeNumber = ''
    const getLastNumber = arrayOperation.length-1
    const getLastNumber2 = arrayDisplay.length-1

    if(arrayOperation.length > 0 && typeof arrayOperation[getLastNumber] === 'number'){
        if(!isNumberComplete){
            isNumberComplete = true
            completeNumber = arrayOperation[getLastNumber] + number/10
            arrayOperation[getLastNumber] =completeNumber
            arrayDisplay[getLastNumber2] = `${completeNumber}`
            renderTxtValue()
            return
        }
        completeNumber = `${arrayOperation[getLastNumber]}` + number
        arrayOperation[getLastNumber] = parseFloat(completeNumber, 10)
        arrayDisplay[getLastNumber2] = completeNumber
        
    }else{
        arrayOperation.push(parseInt(number,10))
        arrayDisplay.push(number)
    }

    renderTxtValue()
}

function getSymbol(simbol){
    if(isCalculated){
        isCalculated= false
    }

    txtOperation.textContent = ''

    if(!isNumberComplete){
        return
    }

    if(typeof arrayOperation[arrayOperation.length-1] === 'number'){
        arrayOperation.push(simbol)
        arrayDisplay.push(simbol)
        console.log('ha entrado')
    }else{
        arrayOperation[arrayOperation.length-1] = simbol
        arrayDisplay[arrayDisplay.length-1] = simbol
        console.log('nanai')
    }
    
    renderTxtValue()
}

function changeSignus(){

    if(isCalculated){
        isCalculated= false
    }


    txtOperation.textContent = ''

    arrayOperation[arrayOperation.length-1] = arrayOperation[arrayOperation.length-1] * (-1)

    if(arrayOperation[arrayOperation.length-1]<0){
        arrayDisplay[arrayDisplay.length-1] = `(${arrayOperation[arrayOperation.length-1]})`
    }else{
        arrayDisplay[arrayDisplay.length-1] = `${arrayOperation[arrayOperation.length-1]}`
    }

    renderTxtValue()

}

function calculatePercentaje(){

    if(isCalculated){
        isCalculated= false
    }

    txtOperation.textContent = ''

    if(typeof arrayOperation[arrayOperation.length-1] === 'string'){
        return
    }
    console.log(arrayDisplay)
    if(arrayDisplay[arrayDisplay.length-1].includes('%')){
        arrayDisplay[arrayDisplay.length-1] = `${arrayDisplay[arrayDisplay.length-1]})%`
    }else{
        arrayDisplay.push('%')
    }
    console.log(arrayOperation)
    if(arrayOperation.length <= 1){
        arrayOperation[arrayOperation.length-1] = arrayOperation[arrayOperation.length-1]/100
    }else{
        arrayOperation[arrayOperation.length-1] = (arrayOperation[arrayOperation.length-1]/100)* arrayOperation[arrayOperation.length-3]
    }

    renderTxtValue()
}

function putComa(){

    if(isCalculated){
        isCalculated = false
        resetOperation()
    }
    
    txtOperation.textContent = ''

    if(!isNumberComplete){
        return
    }

    isNumberComplete = false

    if(typeof arrayOperation[arrayOperation.length-1] === 'string' || arrayOperation.length === 0){
        arrayOperation.push(0)
        arrayDisplay.push('0.')
    }

    renderTxtValue()
}

function calculateTotal(){
    isCalculated = true

    let total = ''
    for( i = 0; i<arrayOperation.length; i++){
        total += arrayOperation[i]
    }

    const totaloperation  = math.evaluate(total)
    
    txtOperation.textContent = getTxtDisplay()

    arrayOperation.length= 0
    arrayOperation.push(totaloperation)

    arrayDisplay.length = 0
    arrayDisplay.push(totaloperation.toString())

    renderTxtValue()
}

