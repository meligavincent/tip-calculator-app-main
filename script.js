"use strict";

const form = document.querySelector("#calculator");
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const customTipInput = document.querySelector("#custom-tip");
const tipRadios = [...document.querySelectorAll('input[name="tip"]')];

const peopleError = document.querySelector("#people-error");
const tipAmountOutput = document.querySelector("#tip-amount");
const totalAmountOutput = document.querySelector("#total-amount");
const resetButton = document.querySelector("#reset-button");

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const toNumber = (value) => {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
};

const getSelectedTip = () => {
  const customTip = toNumber(customTipInput.value);

  if (customTipInput.value.trim() !== "") {
    return Math.max(customTip, 0);
  }

  const selectedRadio = tipRadios.find((radio) => radio.checked);
  return selectedRadio ? toNumber(selectedRadio.value) : 0;
};

const setPeopleError = (message = "") => {
  peopleError.textContent = message;
  peopleInput.setAttribute("aria-invalid", message ? "true" : "false");
};

const updateResetState = () => {
  const hasBill = billInput.value.trim() !== "";
  const hasPeople = peopleInput.value.trim() !== "";
  const hasCustomTip = customTipInput.value.trim() !== "";
  const hasSelectedTip = tipRadios.some((radio) => radio.checked);

  resetButton.disabled = !(hasBill || hasPeople || hasCustomTip || hasSelectedTip);
};

const renderResults = ({ tipPerPerson = 0, totalPerPerson = 0 } = {}) => {
  tipAmountOutput.value = currencyFormatter.format(tipPerPerson);
  totalAmountOutput.value = currencyFormatter.format(totalPerPerson);
};

const calculate = () => {
  const bill = Math.max(toNumber(billInput.value), 0);
  const people = Math.floor(Math.max(toNumber(peopleInput.value), 0));
  const tipPercentage = getSelectedTip();

  updateResetState();

  if (peopleInput.value.trim() !== "" && people === 0) {
    setPeopleError("Can't be zero");
    renderResults();
    return;
  }

  setPeopleError();

  if (bill === 0 || people === 0) {
    renderResults();
    return;
  }

  const tipTotal = bill * (tipPercentage / 100);
  const tipPerPerson = tipTotal / people;
  const totalPerPerson = (bill + tipTotal) / people;

  renderResults({ tipPerPerson, totalPerPerson });
};

const clearCustomTip = () => {
  customTipInput.value = "";
};

const clearSelectedTip = () => {
  tipRadios.forEach((radio) => {
    radio.checked = false;
  });
};

tipRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    clearCustomTip();
    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  clearSelectedTip();
  calculate();
});

form.addEventListener("input", calculate);

form.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    setPeopleError();
    renderResults();
    updateResetState();
  });
});

calculate();