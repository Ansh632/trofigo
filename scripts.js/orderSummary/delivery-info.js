 export let userDetails;
export function displayDeliveryInfo() {
  
const changeButton = document.querySelector('.js-change-btn');
const addressForm = document.querySelector('.js-address-form');
const addressElem = document.querySelector('.js-address');
changeButton.addEventListener('click', () => {
  addressForm.style.display = 'grid';
});


addressForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(addressForm);

   userDetails = {
    name: formData.get('name'),
    mobileNo: formData.get('mobileNo'),
    address: formData.get('address'),
    city: formData.get('city'),
    pincode: formData.get('pincode')
  };


  let addressHtml = `
  <div class="address-name">
    ${userDetails.name}
  </div>

  <div class="address-mobile">
    ${userDetails.mobileNo}
  </div>

  <div class="address-line">
    ${userDetails.address}
  </div>

  <div class="address-location">
    ${userDetails.city}, ${userDetails.pincode}
  </div>
`;

addressElem.innerHTML = addressHtml;

  addressForm.reset();
});

}


const paymentInputs =
  document.querySelectorAll('input[name="payment"]');

  const paymentDetails =
  document.querySelectorAll('.payment-details');

const upiPayment = document.querySelector('.js-upi-payment');
const cardPayment = document.querySelector('.js-card-payment');
const cashPayment = document.querySelector('.js-cash-payment');

export let paymentMethod = '';


function displayRadioChoice() {

  // Hide all three first
    // Hide all 3 UI elements at once
  paymentDetails.forEach((payment) => {
    payment.classList.add('hidden');
  });

  // Find the newly selected radio
  paymentInputs.forEach((input) => {

    if (input.checked) {
      paymentMethod = input.value;
    }

  });


  // Show only the selected payment UI
  if (paymentMethod === 'upi') {
    upiPayment.classList.remove('hidden');

  } else if (paymentMethod === 'card') {
    cardPayment.classList.remove('hidden');

  } else if (paymentMethod === 'cash') {
    cashPayment.classList.remove('hidden');
  }
}


// If the user changes the radio selection
paymentInputs.forEach((input) => {

  input.addEventListener('change', () => {
    displayRadioChoice();
  });

});


// Run once when page first loads
// because Card is already checked in your HTML
displayRadioChoice();
