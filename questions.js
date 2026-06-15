<!DOCTYPE html>
<html>
<head>
    <title>Smart Exam</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>Smart Exam</h1>

        <input type="text" id="nama" placeholder="Masukkan Nama">
        <br><br>

        <input type="text" id="nim" placeholder="Masukkan NIM">
        <br><br>

        <button onclick="mulaiUjian()">Mulai Ujian</button>

        <div id="ujian" style="display:none;">
            <h2>Soal 1</h2>
            <p>Ibukota Indonesia adalah?</p>

            <input type="radio" name="q1"> Jakarta<br>
            <input type="radio" name="q1"> Bandung<br>
            <input type="radio" name="q1"> Surabaya<br>
            <input type="radio" name="q1"> Medan<br>
        </div>
    </div>

    <script src="script.js"></script>

</body>
</html>