document.querySelectorAll('.print-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const { printRecipe } = await import('./print.js');
    printRecipe();
  });
});
