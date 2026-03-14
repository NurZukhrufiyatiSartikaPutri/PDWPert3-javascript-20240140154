let tanggal = new Date();

document.getElementById("tanggal").innerHTML =
"Tanggal sekarang : " + tanggal.toLocaleString();

function booking(){

let nama = document.getElementById("nama").value;
let orang = document.getElementById("orang").value;
let cafe = document.getElementById("cafe").value;
let menu = document.getElementById("menu").value;
let tanggalB = document.getElementById("tanggalBooking").value;
let jam = document.getElementById("jamBooking").value;

if(nama=="" || orang=="" || cafe=="" || menu=="" || tanggalB=="" || jam==""){
alert("Harap isi semua data booking terlebih dahulu!");
}
else{

alert(
"Booking Berhasil!\n\n"+
"Nama : "+nama+
"\nJumlah Orang : "+orang+
"\nCafe : "+cafe+
"\nMenu : "+menu+
"\nTanggal : "+tanggalB+
"\nJam : "+jam
);

}

}

function cekWaktu(){

let sekarang = new Date();
let jamSekarang = sekarang.getHours();

let jamBooking = document.getElementById("jamBooking").value;

if(jamBooking==""){
alert("Silakan pilih jam booking terlebih dahulu!");
return;
}

let jam = parseInt(jamBooking.split(":")[0]);

if(jamSekarang >= jam){
alert("Waktunya ke cafe bukber! 🍽️");
}
else{
alert("Belum waktunya bukber, sabar ya 😊");
}

}