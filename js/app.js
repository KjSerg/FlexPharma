document.addEventListener('DOMContentLoaded', function () {

    document.querySelectorAll('.burger').forEach(function (element) {
        element.addEventListener('click', function (e) {
            e.preventDefault();
            var isActive = element.classList.contains('active');
            var nav = document.querySelector('.header-nav');
            if (isActive) {
                element.classList.remove('active');
                nav.classList.remove('active');
            } else {
                element.classList.add('active');
                nav.classList.add('active');
            }
        });
    })
    document.querySelectorAll('.copy-button-js').forEach(function (element) {
        element.addEventListener('click', function (e) {
            e.preventDefault();
            const copy = element.getAttribute('data-copy');
            if (copy === '#') return;
            copyToClipboard(copy);
            alert(copiedString);
        });
    })
});

function copyToClipboard(text) {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999);
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    console.log('Скопійовано в буфер обміну: ' + text);
}