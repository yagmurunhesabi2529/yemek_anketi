var kayit=localStorage.getItem("anketSecimleri");
if (kayit) {
    var veri= JSON.parse(kayit);
    var alan= document.getElementById("sonucAlani");
    var etiketler={
      "adana":"Adana Kebap",
      "kunefe":"Künefe",
      "trilece":"Trileçe",
      "cay":"Çay",
      "salgam":"Şalgam"

    };
    var yemekMetni=etiketler[veri.yemek]||veri.yemek;
    var corbaMetni=etiketler[veri.corba]||veri.corba;
    var tatliMetni=etiketler[veri.tatli]||veri.tatli;
    var icecekMetni=etiketler[veri.icecek]||veri.icecek;

    
    alan.innerHTML=
        "<p><strong>Ad:</strong>" +veri.ad.toLocaleUpperCase("tr-TR")+"<p/>" +
        "<p><strong>Ana Yemek:</strong>" +yemekMetni.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>Çorba:</strong>" +corbaMetni.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>Tatlı:</strong>" +tatliMetni.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><strong>İçecek:</strong>" +icecekMetni.toLocaleUpperCase("tr-TR") +"<p/>" +
        "<p><a href='index.html'> Yeni bir anket doldurmak için tıklayın.</a></p>" ; 
        yarimAyGoster([veri.yemek,veri.corba,veri.tatli,veri.icecek]);
}

function yarimAyGoster(secimler) {
  var alan = document.getElementById("yarimAySecimler");
  if (!alan) {
    return;
  }
  alan.innerHTML = "";

  var gorseller = {
    "lahmacun": "images/lahmacun.png",
    "manti": "images/manti.png",
    "iskender": "images/iskender.png",
    "adana": "images/adana.png",
    "mantar": "images/kremalımantar.png",
    "mercimek": "images/mercimekçorbası.png",
    "ezogelin": "images/ezogelinçorbası.png",
    "yayla": "images/yaylaçorbası.png",
    "waffle": "images/waffle.png",
    "ekler": "images/ekler.png",
    "kunefe": "images/künefe.png",
    "trilece": "images/trileçe.png",
    "cay": "images/soğukçay.png",
    "kola": "images/kola.png",
    "ayran": "images/ayran.png",
    "salgam": "images/şalgam.png",
    "gazoz": "images/gazoz.png"
  };

  var seciliGorseller = [];
  for (var i = 0; i < secimler.length; i++) {
    if (secimler[i]) {
      var anahtar = secimler[i].toLocaleLowerCase("tr-TR").trim();
      if (gorseller[anahtar]) {
        seciliGorseller.push(gorseller[anahtar]);
      }
    }
  }

  var konumlar = [
    { x: -162, y: 64 },
    { x: -55,  y: 8 },
    { x: 55,   y: 8 },
    { x: 162,  y: 64}
  ];

  for (var j = 0; j < seciliGorseller.length && j < konumlar.length; j++) {
    var img = document.createElement("img");
    img.src = seciliGorseller[j];
    img.className = "yarim-ay-gorsel";
    img.style.transform = "translate(" + konumlar[j].x + "px, " + konumlar[j].y + "px)";
    alan.appendChild(img);
  }
}