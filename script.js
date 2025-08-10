let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let currentInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let value = button.getAttribute('data-value');

    if (button.id === 'clear') {
      currentInput = '';
      display.value = '';
    } 
    else if (button.id === 'equal') {
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
      } catch {
        display.value = 'Error';
      }
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});
