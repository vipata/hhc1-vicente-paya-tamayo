document.querySelectorAll('.print-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const { printRecipe } = await import('./print.js');
    printRecipe();
  });
});

document.querySelectorAll('.video-facade').forEach((facade) => {
  facade.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${facade.dataset.videoId}?autoplay=1`;
    iframe.title = facade.dataset.videoTitle;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    facade.replaceWith(iframe);
  });
});
