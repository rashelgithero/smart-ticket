
document.getElementById('apply').addEventListener('click', applyCoupon);
// use addEventListener on the seat button:
document.getElementById('seat-plan').addEventListener('click', getSeatNumber);
// work on about input field for enable the next button:
document.getElementById('input-field').addEventListener('keyup', sendInputValues);
function buyTickets(){
    const seatSection = document.getElementById('seat');
    seatSection.scrollIntoView({
    behavior: 'smooth'
    });
}
// get the seat number to buy a ticket:
function getSeatNumber(e){
    const targetSeat = e.target;
    if(targetSeat.innerText.length === 2){
        // show the selected seat on the seat area:
        let tst = targetSeat.getAttribute('aria-pressed');
        let tstPressed = (tst === 'true');
        tstPressed = !(tstPressed);
        targetSeat.setAttribute('aria-pressed', tstPressed);
        if(tst === 'false'){
            setSeat('selected-seat', targetSeat);  
        }
        else{
            totalSeatPriceValue(targetSeat);
        }
    }    
}
function setSeat(id,targetSeat){
    const selectedSeat = document.getElementById(id);
    const createDiv = document.createElement('div');
    createDiv.innerHTML = `
         <div class="w-full flex justify-between pt-4 text-[#03071299] font-normal text-[16px]">
            <p>${targetSeat.innerText}</p>
            <p>economoy</p>
            <p id="price${targetSeat.innerText}">550</p>                        
        </div> `   
    createDiv.classList.add(`#${targetSeat.innerText}`)
    selectedSeat.appendChild(createDiv);
    totalSeatPriceValue(targetSeat, createDiv);
}
function removeSeat(targetSeat){
    const element = getSelectedSeat(targetSeat);
    const selectedSeat = document.getElementById('selected-seat');
    selectedSeat.removeChild(element); 
}
function addBackgroundClass(element){
    element.classList.add('bg-[#1DD100]');
    element.classList.add('text-white');
}
function removeBackgroundClass(element){
    element.classList.remove('bg-[#1DD100]');
    element.classList.remove('text-white');
} 
function getSelectedSeat(element){
    const getTargetedSeat = document.getElementsByClassName(`#${element.innerText}`);
    const targetElement = getTargetedSeat[0];
    return targetElement;
}
function totalSeatPriceValue(element, createElement){
    // get the selectedSeat section:
    const selectedSeat = document.getElementById('selected-seat');
    const countSeat = document.getElementById('seat-count');
    const seatLeftElement = document.getElementById('seat-left');
    let seatLeft = parseFloat(seatLeftElement.textContent);
    const total = document.getElementById('total');
    const grandTotal = document.getElementById('grand-total');
    // seat number count:
    let numberOfTicket = selectedSeat.childElementCount;
    
    // get the price value by the price id:
    const isPressed = element.getAttribute('aria-pressed');
    
    if(isPressed === 'false'){
        if( numberOfTicket <= 4){ 
            removeBackgroundClass(element);
            removeSeat(element);
            const totalPriceCalculation = (numberOfTicket - 1 ) * 550;
            total.textContent = totalPriceCalculation;
            grandTotal.innerText = totalPriceCalculation;
            const applyButton = document.getElementById('apply');
            applyButton.setAttribute('disabled', true);
            countSeat.innerText = numberOfTicket - 1;
            seatLeftElement.innerText = seatLeft + 1; 
        }
        else{
            const selectedSeat = document.getElementById('selected-seat');
            selectedSeat.removeChild(selectedSeat.lastChild);
            
        }
    }
    else{
        if(numberOfTicket <= 4){
            const totalPriceCalculation = (numberOfTicket ) * 550;
            total.textContent = totalPriceCalculation;
            grandTotal.innerText = totalPriceCalculation;
            countSeat.innerText = numberOfTicket;
            seatLeftElement.innerText = seatLeft - 1; 
            selectedSeat.appendChild(createElement);
            addBackgroundClass(element);
            if(numberOfTicket === 4){
                const applyButton = document.getElementById('apply');
                applyButton.removeAttribute('disabled');
                grandTotal.innerText = 0;
            }
        }
        else{
            console.log('upto 4')
            selectedSeat.removeChild(selectedSeat.lastChild) 
            removeBackgroundClass(element);    
        }
    }
} 
function sendInputValues(e){
    // get the input value name amd number:
    const nameInput = document.getElementById('inputName');
    const numberInput = document.getElementById('inputNumber');
    // check the valid input name and number:
     const name = getNameInputValue(nameInput.value)
     const number = getNumberInputValue(numberInput.value);
    // use conditions on next button:
    if(name === true && number === true){
        const nextButton = document.getElementById('next-button');
        nextButton.removeAttribute('disabled');
        nextButton.addEventListener('click', () => {
            const successMessage = document.getElementById('success-message');
            successMessage.children[0].classList.remove('hidden');
            my_modal_5.showModal();
            nameInput.value = '';
            numberInput.value = '';
            const reloadButton = document.getElementById('reload-button');
            reloadButton.addEventListener('click', () => {
                window.location.reload()
            })
        })
    }
    else if(nameInput === false){
        alert('please input a valid number')
    }
    // all of conditions in input values:
}
function getNameInputValue(nameInput){
    const textConditions = /^[a-zA-Z]+$/;
    const whiteSpace = /\s/;
    let nextButtonCondition = false;
   if(nameInput.match(textConditions) && nameInput.length < 20 || nameInput.match(whiteSpace) ){
        nextButtonCondition = true;
        return nextButtonCondition
    }
    else if(nameInput === ''){
        nextButtonCondition = false;
        return nextButtonCondition
    }
    else{
        nextButtonCondition = false;
        return nextButtonCondition;
    }
}
function getNumberInputValue(inputNumber){
    const numberConditions = /^[0-9]+$/
    let nextButtonCondition = false;
    if(inputNumber.match(numberConditions) && inputNumber.length === 11){
        nextButtonCondition = true;
        return nextButtonCondition
    }
    else if(inputNumber === ''){
        nextButtonCondition = false;
        return nextButtonCondition
    }
    else{
        nextButtonCondition = false;
        return nextButtonCondition;
    }
}
function applyCoupon(){
    const couponInput = document.getElementById('coupon-input');
    const total = document.getElementById('total');
    const grandTotal = document.getElementById('grand-total')
    const couponValue = couponInput.value;
    console.log(couponInput.value)
    if(couponValue === 'new15'){
        couponInput.value = '';
        const totalValue = total.innerText;
        const totalToNumber = parseFloat(totalValue);
        const grandTotalValue = totalToNumber - (totalToNumber * 15 / 100)
        grandTotal.innerText = grandTotalValue;
    }
    else if(couponValue === 'couple20'){
        couponInput.value = '';
        const totalValue = total.innerText;
        const totalToNumber = parseFloat(totalValue);
        const grandTotalValue = totalToNumber - (totalToNumber * 20 / 100)
        grandTotal.innerText = grandTotalValue;
    }
    else{
        alert('please type a valid coupon');
    }
}
