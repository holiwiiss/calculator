const txtResult = document.querySelector('#actual-operation');
const txtOperation = document.querySelector('#total-number');
const arrayOperation = [] //Array de numeros INT y simbolos STRING
const arrayTxtUx = []

function renderTxtValue(){

    if(arrayTxtUx.length ===0){
        txtResult.textContent = '0'
    }else{
        txtResult.textContent = ''
        arrayTxtUx.forEach(function(element, index) {
            if(element === "*"){
                txtResult.textContent += 'x'
            }else if(element === '.'){
                txtResult.textContent += ','
            }else{
                txtResult.textContent += element
            }
        });
        
    }
}

// para resetear los calculos vacío ambos arrays
function resetOperation(){

    arrayOperation.length = 0
    arrayTxtUx.length = 0

    renderTxtValue()
}

function getNumber(number){

    let completeNumber = ''
    const getLastNumber = arrayOperation.length-1
    const getLastNumber2 = arrayTxtUx.length-1

    if(isCalculated){
        resetOperation()
        isCalculated = false
    }

    if(arrayOperation.length > 0 && typeof arrayOperation[getLastNumber] === 'number'){
        if(!isNumberComplete){
            isNumberComplete = true
            completeNumber = arrayOperation[getLastNumber] + number/10
            arrayOperation[getLastNumber] =completeNumber
            arrayTxtUx[getLastNumber2] = `${completeNumber}`
            renderTxtValue()
            return
        }
        completeNumber = `${arrayOperation[getLastNumber]}` + number
        arrayOperation[getLastNumber] = parseFloat(completeNumber, 10)
        arrayTxtUx[getLastNumber2] = completeNumber
        
    }else{
        arrayOperation.push(parseInt(number,10))
        arrayTxtUx.push(number)
    }

    console.log('calculos internos ')
    console.log(arrayOperation)
    console.log('ux ')
    console.log(arrayTxtUx)

    renderTxtValue()

}

function getSimbol(simbol){

    if(!isNumberComplete){
        return
    }

    if(typeof arrayOperation[arrayOperation.length-1] === 'number'){
        arrayOperation.push(simbol)
        arrayTxtUx.push(simbol)
        console.log('ha entrado')
    }else{
        arrayOperation[arrayOperation.length-1] = simbol
        arrayTxtUx[arrayTxtUx.length-1] = simbol
        console.log('nanai')
    }
    console.log('calculos internos ')
    console.log(arrayOperation)
    console.log('ux ')
    console.log(arrayTxtUx)
    renderTxtValue()
}

function changeSignus(){
    arrayOperation[arrayOperation.length-1] = arrayOperation[arrayOperation.length-1] * (-1)

    if(arrayOperation[arrayOperation.length-1]<0){
        arrayTxtUx[arrayTxtUx.length-1] = `(${arrayOperation[arrayOperation.length-1]})`
    }else{
        arrayTxtUx[arrayTxtUx.length-1] = `${arrayOperation[arrayOperation.length-1]}`
    }
    
    console.log(arrayOperation)
    console.log(arrayTxtUx)

    renderTxtValue()
}

function calculatePercentaje(){
    if(typeof arrayOperation[arrayOperation.length-1] === 'string'){
        return
    }
    arrayTxtUx.push('%')
    if(arrayOperation.length ===1){
        arrayOperation[arrayOperation.length-1] = arrayOperation[arrayOperation.length-1]/100
    }else{
        arrayOperation[arrayOperation.length-1] = (arrayOperation[arrayOperation.length-1]/100)* arrayOperation[arrayOperation.length-3]
    }

    console.log(arrayOperation)
    console.log(arrayTxtUx)
    renderTxtValue()
}

// hacer algo porque puedo poner dos comas
let isNumberComplete = true
function putComa(){

    if(!isNumberComplete){
        return
    }

    isNumberComplete = false

    if(typeof arrayOperation[arrayOperation.length-1] === 'string'){
        arrayOperation.push(0)
        arrayTxtUx.push('0,')
    }

    console.log(arrayOperation)
    console.log(arrayTxtUx)
    renderTxtValue()
}


let isCalculated = false

function calculateTotal(){

    isCalculated = true

    let total = ''
    for( i = 0; i<arrayOperation.length; i++){
        total += arrayOperation[i]
    }

    const totaloperation  = math.evaluate(total)
    //txtOperation.textContent = stringOperation
    console.log(totaloperation)

    //stringOperation = totaloperation.toString()
    //console.log(total)
    txtOperation.textContent = recorrerTextUX()
    arrayTxtUx.length = 0
    arrayTxtUx.push(totaloperation)

    renderTxtValue()
}

function recorrerTextUX(){
    let palabra = ''
    arrayTxtUx.forEach(function(element, index) {
            if(element === "*"){
                palabra += 'x'
            }else{
                palabra+= element
            }
    });
    return palabra
}