function letrehoz() {
    //Lépések, amit követhet:
    //Az üres DIV megkeresése. Ebbe tesszük majd a listát
    let div_elem = document.getElementById("DIV_generalt_lista")
    //Az <ol> elem (node) létrehozása
    let lista = document.createElement("ol")
    //Behelyezés a DIV-be
    div_elem.innerHTML = "";
    div_elem.appendChild(lista);

    //Jöhetnek az <li> elemek
    //Hány elem van? Olvassuk ki!
    let darab = document.getElementById("elemek_szam").value;

    //Egy listaelem létrehozása, utána az <ol> gyermekeként felvétel
    for (let i =1; i<= darab; i++){
        let li = document.createElement("li");      
        lista.appendChild(li);
    }
}

function szinez() {
    //nth-child() - hoz szükséges értékek beszerzése
    let ismetlodes = document.getElementById("nth_n").value;
    let eltolas = document.getElementById("nth_first").value;
    let szin = document.getElementById("szinek_listaja").value;

    //Lekérjük azokn az <li> elemeknek a kollekcióját, amelyekre igaz a szelektor
    let szelektor = "li:nth-child(" + ismetlodes + "n+" + eltolas + ")";
    let elemek = document.querySelectorAll(szelektor);

    //Végigmegyünk minden elemen és a listában megadott színűre állítjuk a backgroundColor-t
    for (let i = 0; i < elemek.length; i++) {
        elemek[i].style.backgroundColor = szin;        
    }
}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}