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

  const userDetails = {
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
  displayRadioChoice()
});

}


function displayRadioChoice(){
  const paymentInputs = document.querySelectorAll('input[name="payment"]');
  let paymentMethod = "";
paymentInputs.forEach((input) => {
  if (input.checked) {
    paymentMethod = input.value;
    console.log(paymentMethod)
  }
});
}
