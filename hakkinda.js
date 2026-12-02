var buton=document.getElementById("vurguBtn");
var kutu=document.getElementById("tanitimKutusu");
var vurguluMu=false;
buton.addEventListener("click",function(){
    if (vurguluMu==false){
        kutu.style.backgroundColor="#f4f6ff";
        kutu.style.padding="15px";
        buton.textContent="Normal Görünüme Dön";
        vurguluMu=true;
    }
    else{
        kutu.style.backgroundColor="";
        kutu.style.padding="";
        buton.textContent="Metni Öne Çıkar.";
        vurguluMu=false;

    }
});
