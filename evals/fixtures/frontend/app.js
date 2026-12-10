const form = document.querySelector('#form');
const status = document.querySelector('#status');
form.addEventListener('submit', async event => {
  event.preventDefault();
  await new Promise(resolve => setTimeout(resolve, 500));
  status.textContent = 'Saved';
});
