let vitri = 0;
let datraloi = false;
let diem = 0;
function trangchu() {
    document.getElementById("baitap").style.display = "none";
    document.getElementById("yes").style.display = "block";
    lamlai();
}
function batdau() {
    document.getElementById("baitap").style.display = "block";
    document.getElementById("yes").style.display = "none";
}
function hienthi() {
    let mang = ["A", "B", "C", "D"];
    for (let i =0;i < 4;i++) {
        document.getElementById(mang[i]).style.backgroundColor = "";
    }
    document.getElementById("tiendo").innerText = "Câu hỏi: " + (vitri + 1) + "/" + cauhoi.length;
    for (let i = 0; i < 4; i++) {
        document.getElementById(mang[i]).innerText = cauhoi[vitri][mang[i]];
    }
    document.getElementById("noidung").innerText = cauhoi[vitri].noidung;
}
function kiemtra(x) {
if (datraloi == true) {
        return;
    }
    if (cauhoi[vitri].dapandung == x) {
    
document.getElementById("skibidi").innerText="dung"
document.getElementById("skibidi").style.color = "green";
diem++;
document.getElementById("diem").innerText="Điểm: " + diem;
} else {
        document.getElementById("skibidi").innerText="sai!" + " " +"Đáp án đúng" + cauhoi[vitri].dapandung;
        document.getElementById("skibidi").style.color = "red";
    }
    datraloi = true;
    if (x == cauhoi[vitri].dapandung) {
        document.getElementById(x).style.backgroundColor = "lightgreen";
    } else {
        document.getElementById(x).style.backgroundColor = "red";
        document.getElementById(cauhoi[vitri].dapandung).style.backgroundColor = "lightgreen";
    }
    }
    function tieptheo () {
        if (datraloi == false) {
            alert("Bạn chưa trả lời câu hỏi.");
            return;
        }
        if (vitri == cauhoi.length - 1) {
            alert("Bạn đã hoàn thành bài kiểm tra.");
            return;
        }
        vitri = vitri + 1;
        datraloi = false;
        document.getElementById("skibidi").innerText = "";
        hienthi ();
    }
        function ngaunhien () {
        for (let i = cauhoi.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            let temp = cauhoi[i];
            cauhoi[i] = cauhoi[j];
            cauhoi[j] = temp;
        }
    }
     ngaunhien();
    function lamlai () {
        ngaunhien();
        vitri = 0;
        diem = 0;
        datraloi = false;
        document.getElementById("diem").innerText="Điểm: " + diem;
        document.getElementById("skibidi").innerText = "";
        hienthi ();
    }
hienthi();