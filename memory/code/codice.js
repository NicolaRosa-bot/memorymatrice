let carte=[];
let prima=null;
let seconda=null;
let blocca=false;

function iniziaGioco(){
    let diff=document.getElementById("difficolta").value;
    let righe;
    let colonne;

    if(diff=="easy"){
        righe=2; colonne=4;
    }else if(diff=="medium"){
        righe=4; colonne=4;
    }else{
        righe=6; colonne=6;
    }

creaCarte(righe, colonne);
creaGriglia(righe, colonne);
}

function creaCarte(righe, colonne){
    let totale=righe * colonne;
    let numeri=[];

    for(let i=1; i<=totale/2; i++){
        numeri.push(i);
        numeri.push(i);
    }

    for(let i=0; i<numeri.length; i++){
        let j=Math.floor(Math.random()*numeri.length);
        [numeri[i], numeri[j]]=[numeri[j], numeri[i]];
    }

carte=[];
let index=0;

    for(let r=0; r<righe; r++){
        carte[r]=[];
        for(let c=0; c<colonne; c++){
            carte[r][c]=numeri[index++];
        }
    }

}

function creaGriglia(righe, colonne){
    let griglia=document.getElementById("grid");
    griglia.innerHTML="";
    griglia.style.gridTemplateColumns="repeat(" + colonne + ")";

    prima=null;
    seconda=null;
    blocca=false;

    for(let r=0; r<righe; r++){
        for (let c=0; c<colonne; c++) {
            griglia.innerHTML +="<div class='card' id='c" + r + "-" + c + "' onclick='scopri(" + r + "," + c + ")'></div>";
        }
    }
}

function scopri(r, c){
    if(blocca) return;

    let carta=document.getElementById("c" + r + "-" + c);
    if(carta.innerHTML !== "")return;

    carta.innerHTML=carte[r][c];

    if(!prima){
        prima={ r: r, c: c };
    }else{
        seconda={ r: r, c: c };
        blocca=true;

        if(carte[prima.r][prima.c]==carte[seconda.r][seconda.c]){
            prima=null;
            seconda=null;
            blocca=false;
        }else{
            setTimeout(nascondi, 1000);
        }
    }
}

function nascondi(){
    document.getElementById("c" + prima.r + "-" + prima.c).innerHTML = "";
    document.getElementById("c" + seconda.r + "-" + seconda.c).innerHTML = "";
    prima=null;
    seconda=null;
    blocca=false;
}
