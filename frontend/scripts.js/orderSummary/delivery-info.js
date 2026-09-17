export let userDetails;

export let paymentMethod = '';


export function displayDeliveryInfo() {

  const changeButton =
    document.querySelector('.js-change-btn');

  const addressForm =
    document.querySelector('.js-address-form');

  const addressElem =
    document.querySelector('.js-address');


  changeButton.addEventListener('click', () => {

    addressForm.style.display = 'grid';

  });


  addressForm.addEventListener('submit', (event) => {

    event.preventDefault();


    const formData =
      new FormData(addressForm);


    userDetails = {

      name:
        formData.get('name'),

      mobileNo:
        formData.get('mobileNo'),

      address:
        formData.get('address'),

      city:
        formData.get('city'),

      pincode:
        formData.get('pincode')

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


    addressElem.innerHTML =
      addressHtml;


    addressForm.reset();


    // Hide form again after saving address
    addressForm.style.display =
      'none';

  });



  /*
    PAYMENT
  */

  const paymentInputs =
    document.querySelectorAll(
      'input[name="payment"]'
    );


  const paymentDetails =
    document.querySelectorAll(
      '.payment-details'
    );


  const upiPayment =
    document.querySelector(
      '.js-upi-payment'
    );


  const cardPayment =
    document.querySelector(
      '.js-card-payment'
    );


  const cashPayment =
    document.querySelector(
      '.js-cash-payment'
    );


  function displayRadioChoice() {

    // Hide all payment detail sections first
    paymentDetails.forEach((payment) => {

      payment.classList.add('hidden');

    });


    // Find selected payment option
    paymentInputs.forEach((input) => {

      if (input.checked) {

        paymentMethod =
          input.value;

      }

    });


    // Show selected payment section
    if (paymentMethod === 'upi') {

      upiPayment.classList.remove(
        'hidden'
      );

    } else if (
      paymentMethod === 'card'
    ) {

      cardPayment.classList.remove(
        'hidden'
      );

    } else if (
      paymentMethod === 'cash'
    ) {

      cashPayment.classList.remove(
        'hidden'
      );

    }

  }


  paymentInputs.forEach((input) => {

    input.addEventListener(
      'change',
      () => {

        displayRadioChoice();

      }
    );

  });


  // Cash is already checked in HTML,
  // so show its section when checkout loads
  displayRadioChoice();

}