var kayit=localStorage.getItem("anketSecimleri");
if (kayit) {
    var veri= JSON.parse(kayit);
    var alan= document.getElementById("sonucAlani");
    
    alan.innerHTML=
        "<p><strong>Ad:</strong>" +veri.ad +"<p/>" +
        "<p><strong>Ana Yemek:</strong>" +veri.yemek +"<p/>" +
        "<p><strong>Çorba:</strong>" +veri.corba +"<p/>" +
        "<p><strong>Tatlı:</strong>" +veri.tatli +"<p/>" +
        "<p><strong>İçecek:</strong>" +veri.icecek +"<p/>" +
        "<p><a href='index.html'> Yeni bir anket doldurmak için tıklayın.</a></p>" ; 
}