const ratingState = document.getElementById('rating-state');
const thankYouState = document.getElementById('thank-you-state');
const btnSubmit = document.getElementById('submit-btn');
const ratingResult = document.getElementById('rating-result');
const numberButtons = document.querySelectorAll('.number');

let selectRating = null;

numberButtons.forEach((button) => {
  button.addEventListener('click', () => {

    numberButtons.forEach((btn) => {
      btn.classList.remove('selected');
    });

    button.classList.add('selected');

    selectRating = button.innerText;
  });
});

btnSubmit.addEventListener('click', () => {

  if (!selectRating) {
    alert('数字を選んでください');
    return;
  }


  ratingResult.innerText = selectRating;

  ratingState.classList.add('hidden');
  thankYouState.classList.remove('hidden');
});
