var form= document. querySelector("form");

form.addEventListener("submit",function(e){
    e.preventDefault();

    var ad =document.getElementById("ad").value;
    var yemekSecim= document.querySelector('input[name="yemek"]:checked');
    var corbaSecim= document.querySelector('input[name="corba"]:checked');
    var tatliSecim= document.querySelector('input[name="tatli"]:checked');
    var icecekSecim= document.querySelector('input[name="icecek"]:checked');

    var yemek ="";
    var corba ="";
    var tatli ="";
    var icecek ="";

    if (yemekSecim) {
        yemek = yemekSecim.value;    
    }
    
    if (corbaSecim) {
        corba=corbaSecim.value;       
    }

    if (tatliSecim) {
        tatli=tatliSecim.value;
    }

    if (icecekSecim){
        icecek=icecekSecim.value;
    }

    var secimler ={
        ad: ad,
        yemek:yemek,
        corba:corba,
        tatli:tatli,
        icecek:icecek,
    };

    localStorage.setItem("anketSecimleri",JSON.stringify(secimler));
    window.location.href="sonuc.html";
});