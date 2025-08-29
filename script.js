function bmi(){
    let weight = document.getElementById('weight');
    let height = document.getElementById('height');
    height.value = height.value / 100;
    let value = document.getElementById('value');
    let condition = document.getElementById('condition');
    // let heading = document.getElementById('heading');
    // heading.style.color = 'blue';
    let result = (weight.value / (height.value * height.value)).toFixed(2);
    value.innerText = result;
    weight.value='';
    height.value='';
    if(result < 18.5){
        condition.innerText = 'Underweight.';
        condition.style.color = 'yellow'
    }
    else if(result >= 18.5 && result <= 24.9){
        condition.innerText= 'Normal weight.';
        condition.style.color = 'green';
    }
    else if(result >= 25 && result <= 29.9){
        condition.innerText = 'Overweight.';
        condition.style.color = 'orange';
    }
    else if(result>= 30 && result <=35){
        condition.innerText = 'Obesity.';
        condition.style.color = 'red';
    }
    else if (result > 35){
        condition.innerText = 'Severe obesity.';
        condition.style.color = 'violet';
    }
}