/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const conEl =  document.getElementById("convert-el")
let inputEl = document.getElementById("input-el")
let lengthEl =document.getElementById("lengthel")
let volumeEl =document.getElementById("volumel")
let massEl =document.getElementById("massel")
const metertofeet = 3.281
const feettometer = 1/metertofeet
const litretogallon = 0.264
const gallontolitre = 1/litretogallon
const kilogramtopound = 2.204
const poundtokilogram = 1/kilogramtopound




conEl.addEventListener("click",function(){
    let inputValue = Number(inputEl.value)
    convert(inputValue)
})



function convert(value){
    lengthEl.innerHTML = `${value} meters = ${(value*metertofeet).toFixed(3)} feet | ${value} feet = ${(value*feettometer).toFixed(3)} meters`
    volumeEl.innerHTML = `${value} litres = ${(value*litretogallon).toFixed(3)} gallons | ${value} gallon = ${(value*gallontolitre).toFixed(3)} litres`
    massEl.innerHTML = `${value} kilogram = ${(value*kilogramtopound).toFixed(3)} pounds| ${value} pound = ${(value*poundtokilogram).toFixed(3)} kilogram`
}


