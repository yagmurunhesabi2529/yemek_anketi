var toplam=Number(localStorage.getItem("toplamKatilim")) ||0;
var alan=document.getElementById("istatistikAlani");

if (toplam>0){
    var manti=Number(localStorage.getItem("yemek_manti")) || 0;
    var iskender=Number(localStorage.getItem("yemek_iskender")) || 0;
    var lahmacun=Number(localStorage.getItem("yemek_lahmacun")) || 0;
    var hamburger=Number(localStorage.getItem("yemek_hamburger")) || 0;
    var adana=Number(localStorage.getItem("yemek_adana")) || 0;

    var mercimek=Number(localStorage.getItem("corba_mercimek")) || 0;
    var ezogelin=Number(localStorage.getItem("corba_ezogelin")) || 0;
    var mantar=Number(localStorage.getItem("corba_mantar")) || 0;
    var yayla=Number(localStorage.getItem("corba_yayla")) || 0;


    var ekler=Number(localStorage.getItem("tatli_ekler")) || 0;
    var waffle=Number(localStorage.getItem("tatli_waffle")) || 0;
    var baklava=Number(localStorage.getItem("tatli_baklava")) || 0;
    var kunefe=Number(localStorage.getItem("tatli_kunefe")) || 0;
    var trilece=Number(localStorage.getItem("tatli_trilece")) || 0;


    var kola=Number(localStorage.getItem("icecek_kola")) || 0;
    var ayran=Number(localStorage.getItem("icecek_ayran")) || 0;
    var cay=Number(localStorage.getItem("icecek_cay")) || 0;
    var salgam=Number(localStorage.getItem("icecek_salgam")) || 0;
    var gazoz=Number(localStorage.getItem("icecek_gazoz")) || 0;


    var mantiYuzde=(manti/toplam)*100;
    var iskenderYuzde=(iskender/toplam)*100;
    var lahmacunYuzde=(lahmacun/toplam)*100;
    var hamburgerYuzde=(hamburger/toplam)*100;
    var adanaYuzde=(adana/toplam)*100;

    var mercimekYuzde=(mercimek/toplam)*100;
    var ezogelinYuzde=(ezogelin/toplam)*100;
    var mantarYuzde=(mantar/toplam)*100;
    var yaylaYuzde=(yayla/toplam)*100;


    var eklerYuzde=(ekler/toplam)*100;
    var waffleYuzde=(waffle/toplam)*100;
    var baklavaYuzde=(baklava/toplam)*100;
    var kunefeYuzde=(kunefe/toplam)*100;
    var trileceYuzde=(trilece/toplam)*100;


    var kolaYuzde=(kola/toplam)*100;
    var ayranYuzde=(ayran/toplam)*100;
    var cayYuzde=(cay/toplam)*100;
    var salgamYuzde=(salgam/toplam)*100;
    var gazozYuzde=(gazoz/toplam)*100;

    alan.innerHTML="<p><strong>Toplam Katılım Sayısı:</strong>"+toplam+"kişi</p>"+
    "<h3>Ana Yemek</h3>"+
    "<p>Mantı:"+manti+"/"+toplam+"kişi(%"+mantiYuzde+")</p>"+
    "<p>İskender:"+iskender+"/"+toplam+"kişi(%"+iskenderYuzde+")</p>"+
    "<p>lahmacun:"+lahmacun+"/"+toplam+"kişi(%"+lahmacunYuzde+")</p>"+
    "<p>Hamburger:"+hamburger+"/"+toplam+"kişi(%"+hamburgerYuzde+")</p>"+
    "<p>Adana Kebap:"+adana+"/"+toplam+"kişi(%"+adanaYuzde+")</p>"+

    "<h3>Çorba</h3>"+
    "<p>Mercimek Çorbası:"+mercimek+"/"+toplam+"kişi(%"+mercimekYuzde+")</p>"+
    "<p>Ezogelin Çorbası:"+ezogelin+"/"+toplam+"kişi(%"+ezogelinYuzde+")</p>"+
    "<p>Kremalı Mantar Çorbası:"+mantar+"/"+toplam+"kişi(%"+mantarYuzde+")</p>"+
    "<p>Yayla Çorbası:"+yayla+"/"+toplam+"kişi(%"+yaylaYuzde+")</p>"+


    "<h3>Tatlı</h3>"+
    "<p>Ekler:"+ekler+"/"+toplam+"kişi(%"+eklerYuzde+")</p>"+
    "<p>Waffle:"+waffle+"/"+toplam+"kişi(%"+waffleYuzde+")</p>"+
    "<p>Soğuk Baklava:"+baklava+"/"+toplam+"kişi(%"+baklavaYuzde+")</p>"+
    "<p>Künefe:"+kunefe+"/"+toplam+"kişi(%"+kunefeYuzde+")</p>"+
    "<p>Trileçe:"+trilece+"/"+toplam+"kişi(%"+trileceYuzde+")</p>"+


    
    "<h3>İçecek</h3>"+
    "<p>Kola:"+kola+"/"+toplam+"kişi(%"+kolaYuzde+")</p>"+
    "<p>Ayran:"+ayran+"/"+toplam+"kişi(%"+ayranYuzde+")</p>"+
    "<p>Soğuk Çay:"+cay+"/"+toplam+"kişi(%"+cayYuzde+")</p>"+
    "<p>Şalgam:"+salgam+"/"+toplam+"kişi(%"+salgamYuzde+")</p>"+
    "<p>Gazoz:"+gazoz+"/"+toplam+"kişi(%"+gazozYuzde+")</p>";


}else{
    alan.innerHTML="<p>Henüz anket katılımı bulunmuyor.</p>";
}
























































