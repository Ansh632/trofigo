
export let userDetails;
export let paymentMethod = '';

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

    const name = formData.get('name')?.trim() || '';
    const mobileNo = formData.get('mobileNo')?.trim() || '';
    const address = formData.get('address')?.trim() || '';
    const city = formData.get('city')?.trim() || '';
    const pincode = formData.get('pincode')?.trim() || '';

    if (!name || !mobileNo || !address || !city || !pincode) {
      alert('Please fill in all delivery details.');
      return;
    }

    const mobilePattern = /^[6-9][0-9]{9}$/;

    if (!mobilePattern.test(mobileNo)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (address.length < 5) {
      alert('Please enter a complete delivery address.');
      return;
    }

    const pincodePattern = /^[0-9]{6}$/;

    if (!pincodePattern.test(pincode)) {
      alert('Please enter a valid 6-digit pincode.');
      return;
    }

    userDetails = {
      name,
      mobileNo,
      address,
      city,
      pincode
    };

    const addressHtml = `
      <div class="address-name"></div>

      <div class="address-mobile"></div>

      <div class="address-line"></div>

      <div class="address-location"></div>
    `;

    addressElem.innerHTML = addressHtml;

    addressElem.querySelector('.address-name').textContent =
      userDetails.name;

    addressElem.querySelector('.address-mobile').textContent =
      userDetails.mobileNo;

    addressElem.querySelector('.address-line').textContent =
      userDetails.address;

    addressElem.querySelector('.address-location').textContent =
      `${userDetails.city}, ${userDetails.pincode}`;

    addressForm.reset();
    addressForm.style.display = 'none';
  });

  const paymentInputs = document.querySelectorAll('input[name="payment"]');
  const paymentDetails = document.querySelectorAll('.payment-details');
  const upiPayment = document.querySelector('.js-upi-payment');
  const cardPayment = document.querySelector('.js-card-payment');
  const cashPayment = document.querySelector('.js-cash-payment');

  function displayRadioChoice() {
    paymentDetails.forEach((payment) => {
      payment.classList.add('hidden');
    });

    paymentInputs.forEach((input) => {
      if (input.checked) {
        paymentMethod = input.value;
      }
    });

    if (paymentMethod === 'upi') {
      upiPayment.classList.remove('hidden');
    } else if (paymentMethod === 'card') {
      cardPayment.classList.remove('hidden');
    } else if (paymentMethod === 'cash') {
      cashPayment.classList.remove('hidden');
    }
  }

  paymentInputs.forEach((input) => {
    input.addEventListener('change', () => {
      displayRadioChoice();
    });
  });

  displayRadioChoice();
}
