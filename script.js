let waktu = 300;
let timer;

function mulaiUjian(){

    let nama = document.getElementById("nama").value;
    let nim = document.getElementById("nim").value;

    if(nama === "" || nim === ""){
        alert("Nama dan NIM wajib diisi!");
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("ujian").style.display = "block";

    mulaiTimer();
}

function mulaiTimer(){

    timer = setInterval(function(){

        waktu--;

        document.getElementById("timer").innerHTML =
            "Waktu: " + waktu + " detik";

        if(waktu <= 0){

            clearInterval(timer);

            alert("Waktu Habis!");

            cekNilai();
        }

    },1000);
}

function cekNilai(){

    clearInterval(timer);

    let skor = 0;

    if(document.querySelector('input[name="q1"]:checked')?.value === "A")
        skor += 20;

    if(document.querySelector('input[name="q2"]:checked')?.value === "A")
        skor += 20;

    if(document.querySelector('input[name="q3"]:checked')?.value === "C")
        skor += 20;

    if(document.querySelector('input[name="q4"]:checked')?.value === "B")
        skor += 20;

    if(document.querySelector('input[name="q5"]:checked')?.value === "A")
        skor += 20;

    let nama = document.getElementById("nama").value;
    let nim = document.getElementById("nim").value;

    document.getElementById("ujian").style.display = "none";

    document.getElementById("hasil").innerHTML = `
        <h2>Hasil Ujian</h2>
        <p>Nama : ${nama}</p>
        <p>NIM : ${nim}</p>
        <p>Nilai : ${skor}</p>
    `;
}