const container = document.querySelector('#container');

let isOpen = false;

function openPresent() {
  container.innerHTML = `
    <h1>Hooray! 🎉</h1>
    <img id="gift" src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExamluM3Uxb2FsdGtmM3ZicXExcjc3eHk5dWlwZmFvbGFkOWV2aTJsdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Osa136wm7Mg9MSd4zw/giphy.gif">
  `;

  document.querySelector('#gift').addEventListener('click', closePresent);
  isOpen = true;
}

function closePresent() {
  container.innerHTML = `
    <h1>Click for a present:</h1>
    <img id="gift" src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/1083533/gift-icon.png">
  `;

  document.querySelector('#gift').addEventListener('click', openPresent);
  isOpen = false;
}

// initial setup
document.querySelector('#gift').addEventListener('click', openPresent);