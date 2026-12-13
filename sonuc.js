var kayit=localStorage.getItem("anketSecimleri");
if (kayit) {
    var veri= JSON.parse(kayit);
    var alan= document.getElementById("sonucAlani");
    
    alan.innerHTML=
        "<p><strong>Ad:</strong>" +veri.ad.toLocaleUpperCase("tr-TR")+"<p/>" +
        "<p><strong>Ana Yemek:</strong>" +veri.yemek.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>Çorba:</strong>" +veri.corba.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>Tatlı:</strong>" +veri.tatli.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>İçecek:</strong>" +veri.icecek.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><a href='index.html'> Yeni bir anket doldurmak için tıklayın.</a></p>" ; 
}