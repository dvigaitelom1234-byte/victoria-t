function otkrytOkno(sobytie) {
    const ssylka = sobytie.target.closest('[data-okno]');
    if (!ssylka || sobytie.ctrlKey || sobytie.metaKey || sobytie.shiftKey) return;

    const okno = document.getElementById(ssylka.dataset.okno);
    if (!okno?.showModal) return;

    sobytie.preventDefault();
    if (okno.querySelector('article')) {
        const original = ssylka.hasAttribute('data-original');
        okno.querySelector(original ? '#original' : '#tekst').checked = true;
        okno.querySelector('#masshtab').checked = false;
    }
    okno.showModal();
    okno.querySelectorAll('.prosmotr').forEach(blok => blok.scrollTo(0, 0));
}

document.addEventListener('click', otkrytOkno);
