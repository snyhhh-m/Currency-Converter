const BASE_URL = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(" form button");
const fromCurr = document.querySelector(".From select");
const toCurr = document.querySelector(".To select");
const msg = document.querySelector(".msg");

for ( select of dropdowns) {
    for( currCode in countrylist){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name ==="from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval === "0"){
        amount.value = "1";
        amtval = 1;
    }
    const URL = `${BASE_URL}/${fromCurr.value}`;
     let response = await fetch(URL);
     let data = await response.json();
     let rate = data.rates[toCurr.value];

     let finalAmaount = amtval * rate;
     msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmaount} ${toCurr.value}`;
};


const updateFlag = (select)=>{
   let currCode = select.value;
   let countryCode = countrylist[currCode];
   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
   let img = select.parentElement.querySelector("img");
    img.src = newSrc;
};
  
    btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load",() =>{
    updateExchangeRate();
});