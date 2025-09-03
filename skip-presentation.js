function skipSlide(button) {
    if (!button) return;

    button.classList.remove('disabled');
    button.removeAttribute('disabled');
    button.click(); // Optional: click the button automatically
}

const nextButton = document.getElementById('next-slide-button');
if (nextButton) {

    skipSlide(nextButton);

    const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.type === 'attributes' &&
                (mutation.attributeName === 'class' || mutation.attributeName === 'disabled')) {
                if (nextButton.classList.contains('disabled') || nextButton.hasAttribute('disabled')) {
                    skipSlide(nextButton);
                }
            }
        }
    });

    observer.observe(nextButton, { attributes: true });
}