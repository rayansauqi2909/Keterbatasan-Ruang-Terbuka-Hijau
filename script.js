const tombolRincian = document.querySelectorAll(".tombol-rincian");
tombolRincian.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const idIsi = tombol.getAttribute("aria-controls");
        const isi = document.getElementById(idIsi);
        const akanDibuka = isi.hidden;
        isi.hidden = !akanDibuka;
        tombol.setAttribute("aria-expanded", String(akanDibuka));
        tombol.querySelector(".ikon-rincian").textContent =
            akanDibuka ? "−" : "+";
    });
});