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
    var toplam= Number(localStorage.getItem("toplamKatilim"))||0;
    toplam=toplam+1;
    localStorage.setItem("toplamKatilim",toplam);
    if(yemek==="manti"){
        var mantiSayisi=Number(localStorage.getItem("yemek_manti"))||0;
        localStorage.setItem("yemek_manti",mantiSayisi+1);
    }
    
    if(yemek==="iskender"){
        var iskenderSayisi=Number(localStorage.getItem("yemek_iskender"))||0;
        localStorage.setItem("yemek_iskender",iskenderSayisi+1);
    }

    if(yemek==="lahmacun"){
        var lahmacunSayisi=Number(localStorage.getItem("yemek_lahmacun"))||0;
        localStorage.setItem("yemek_lahmacun",lahmacunSayisi+1);
    }


    if(yemek==="hamburger"){
        var hamburgerSayisi=Number(localStorage.getItem("yemek_hamburger"))||0;
        localStorage.setItem("yemek_hamburger",hamburgerSayisi+1);
    }

    if(yemek==="adana_kebap"){
        var adanaSayisi=Number(localStorage.getItem("yemek_adana_kebap"))||0;
        localStorage.setItem("yemek_adana_kebap",adanaSayisi+1);
    }


    if(corba==="mercimek"){
        var mercimekSayisi=Number(localStorage.getItem("corba_mercimek"))||0;
        localStorage.setItem("corba_mercimek",mercimekSayisi+1);
    }

    if(corba==="ezogelin"){
        var ezogelinSayisi=Number(localStorage.getItem("corba_ezogelin"))||0;
        localStorage.setItem("corba_ezogelin",ezogelinSayisi+1);
    }



    if(corba==="mantar"){
        var mantarSayisi=Number(localStorage.getItem("corba_mantar"))||0;
        localStorage.setItem("corba_mantar",mantarSayisi+1);
    }


    if(corba==="yayla"){
        var yaylaSayisi=Number(localStorage.getItem("corba_yayla"))||0;
        localStorage.setItem("corba_yayla",yaylaSayisi+1);
    }


    if(tatli==="ekler"){
        var eklerSayisi=Number(localStorage.getItem("tatli_ekler"))||0;
        localStorage.setItem("tatli_ekler",eklerSayisi+1);
    }


    if(tatli==="waffle"){
        var waffleSayisi=Number(localStorage.getItem("tatli_waffle"))||0;
        localStorage.setItem("tatli_waffle",waffleSayisi+1);
    }


    if(tatli==="baklava"){
        var baklavaSayisi=Number(localStorage.getItem("tatli_baklava"))||0;
        localStorage.setItem("tatli_baklava",baklavaSayisi+1);
    }

    if(tatli==="künefe"){
        var kunefeSayisi=Number(localStorage.getItem("tatli_künefe"))||0;
        localStorage.setItem("tatli_künefe",kunefeSayisi+1);
    }


    if(tatli==="trileçe"){
        var trileceSayisi=Number(localStorage.getItem("tatli_trileçe"))||0;
        localStorage.setItem("tatli_trileçe",trileceSayisi+1);
    }


    if(icecek==="kola"){
        var kolaSayisi=Number(localStorage.getItem("icecek_kola"))||0;
        localStorage.setItem("icecek_kolai",kolaSayisi+1);
    }



    if(icecek==="ayran"){
        var ayranSayisi=Number(localStorage.getItem("icecek_ayran"))||0;
        localStorage.setItem("icecek_ayran",ayranSayisi+1);
    }



    if(icecek==="çay"){
        var caySayisi=Number(localStorage.getItem("icecek_çay"))||0;
        localStorage.setItem("icecek_çay",caySayisi+1);
    }


    if(icecek==="şalgam"){
        var salgamSayisi=Number(localStorage.getItem("icecek_şalgam"))||0;
        localStorage.setItem("icecek_şalgam",salgamSayisi+1);
    }


    if(icecek==="gazoz"){
        var gazozSayisi=Number(localStorage.getItem("icecek_gazoz"))||0;
        localStorage.setItem("icecek_gazoz",gazozSayisi+1);
    }


    window.location.href="sonuc.html";
});