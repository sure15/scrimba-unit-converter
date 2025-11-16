/*
1 meter = 3.28084 feet
1 liter = 0.264172 gallon
1 kilogram = 2.20462 pound
*/

const inputEl = document.getElementById('input-convert')
const convertBtn = document.getElementById('convert-btn')
const lengthEl = document.getElementById('length-content')
const volumeEl = document.getElementById('volume-content')
const massEl = document.getElementById('mass-content')

function render(value) {
  const lengthFeet = (value * 3.28084).toFixed(3)
  const lengthMeters = (value / 3.28084).toFixed(3)

  lengthEl.innerHTML = `${value} meters = ${lengthFeet} feet | ${value} feet = ${lengthMeters} meters`

  const volumeGallon = (value * 0.264172).toFixed(3)
  const volumeLiters = (value / 0.264172).toFixed(3)

  volumeEl.innerHTML = `${value} liters = ${volumeGallon} gallons | ${value} gallons = ${volumeLiters} liters`

  const massPounds = (value * 2.20462).toFixed(3)
  const massKilograms = (value / 2.20462).toFixed(3)

  massEl.innerHTML = `${value} kilos = ${massPounds} pounds | ${value} pounds = ${massKilograms} kilos`

}

convertBtn.addEventListener('click', function () {
  const value = Number(inputEl.value)
  render(value)
})

inputEl.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convertBtn.click();
  }
});