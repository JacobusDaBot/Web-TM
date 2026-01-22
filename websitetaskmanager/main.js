


let newchart =[
{
    cname:'CPU',
    clength:600,
    cheight:180,
    cpos:[0],
    defvalue:'0'

},{
    cname:'Memory',
    clength:600,
    cheight:180,
    cpos:[0],
    defvalue:'0'

},
{
    cname:'SWAP',
    clength:600,
    cheight:180,
    cpos:[0],//iseconds
    defvalue:'0'

}]
let corecharts={
    Cheight:130,
    Clength:200
}  

let corevalues=[0];

var iminutes=1;
var iseconds=iminutes*2*60;


const xmlhttp = new XMLHttpRequest();
let bfirsttime=true;
xmlhttp.onload = function() {
    
    let paragraph = document.getElementById('paragraph');
    let myObj = JSON.parse(this.responseText);       
    let strmessage=myObj.messagetext;
    paragraph.innerHTML = strmessage;
    let cpupercent=myObj.cpupercent;
    let mempercent=myObj.mempercent;
    let swappercent=myObj.swappercent;   
    let cores =myObj.cores;
    let swaptotal=myObj.swaptotal;
    let memtotal=myObj.memtotal;
    let swapused=myObj.swapused;
    let memused=myObj.memused;
    if (bfirsttime==true){
        bfirsttime=false;
        let pcoresl = document.getElementById('coresrow');
        let icount =0;
        while(true){ 
            strnewcol='<td>';
            for (let ik=1;ik<5;ik++){
                if (icount>(cores.length-1)){break;}
                
                let stringhead2='<h4 id=hcore'+Number(icount)+'>'+'CPU'+Number(icount)+'</h2> ';
                let stringcanvas=('<canvas class="clscores" id=CPUChart'+Number(icount)+' width="'+(corecharts.Clength+60)
                +'px" height="'+corecharts.Cheight+'px"'
                +'>p</canvas>');
                strnewcol =strnewcol+stringhead2+stringcanvas;
                let newarr=[]
                for (let ival=0;ival<iseconds+5;ival++){newarr[ival]=1;}
                corevalues[icount]=newarr;
                icount+=1;
            };
             
            pcoresl.innerHTML =pcoresl.innerHTML+strnewcol+'</td>';
            if(icount>(cores.length-1)){break;}
        }
        
    }

    let thishead1=document.getElementById('h'+newchart[1].cname);
    thishead1.innerHTML=newchart[1].cname+'<br>Total:  '+memtotal;
    let thishead2=document.getElementById('h'+newchart[2].cname);
    thishead2.innerHTML=newchart[2].cname+'<br>Total:  '+swaptotal;
    if (Bpercent == true){      
        newchart[0].defvalue= cpupercent+'%'; 
        newchart[1].defvalue=mempercent+'%';
        newchart[2].defvalue=swappercent+'%';
        
    }else{  
        newchart[0].defvalue=cpupercent+'%';
        newchart[1].defvalue=memused;
        newchart[2].defvalue=swapused;
    } 

    let canv1= document.getElementById('CPU');
    let canv2= document.getElementById('Memory');
    let canv3= document.getElementById('SWAP');   

    refreshcanvas(canv1,newchart[0],cpupercent);
    refreshcanvas(canv2,newchart[1],mempercent);
    refreshcanvas(canv3,newchart[2],swappercent);
    refreshcpucores(cores);
} 
var Bpercent = true;
function changepercent(){
    if (Bpercent==true){
        let thisbutton = document.getElementById('resourcevalues');
        thisbutton.innerHTML="change resource value to VALUES";
        
        Bpercent = false;
    }
    else if (Bpercent==false){
        let thisbutton = document.getElementById('resourcevalues');
        thisbutton.innerHTML="change resource value to PERCENT";
        Bpercent = true;
    }
}
function refreshcpucores(icores){
    for (let i=0;i<icores.length;i++){
        
        let thiscore = document.getElementById('CPUChart'+i);
        thiscore.width = thiscore.width;
        thisctx=thiscore.getContext("2d");
        for (let ik=0;ik<iseconds;ik++){
            corevalues[i][ik]=corevalues[i][ik+1];        
        }
        corevalues[i][iseconds]=icores[i];
        for  (let ik=0;ik<iseconds;ik++){        
            thisctx.moveTo(corecharts.Clength/(iseconds/ik),corecharts.Cheight-(corecharts.Cheight*corevalues[i][ik]/100));
            thisctx.lineTo(corecharts.Clength/(iseconds/(ik+1)),corecharts.Cheight-(corecharts.Cheight*corevalues[i][ik+1]/100));
            thisctx.strokeStyle = "white";
            thisctx.stroke();
        }
        thisctx.font = "20px Arial";
        thisctx.fillStyle = "rgb(31, 107, 1)";
        thisctx.fillText(icores[i]+'%', corecharts.Clength+5,corecharts.Cheight-(corecharts.Cheight*corevalues[i][iseconds]/100)-5);
    }

}


function refreshcanvas(thiscanv,thischart,newvalue){
    thiscanv.width = thiscanv.width;
    thisctx=thiscanv.getContext("2d");
    //thisctx.clearRect(0, 0,iseconds0, 200);
    for (let i=0;i<iseconds;i++){
        thischart.cpos[i]=thischart.cpos[i+1];        
    }
    thischart.cpos[iseconds]=newvalue;
    
    for  (let i=0;i<iseconds;i++){        
        thisctx.moveTo(thischart.clength/(iseconds/i),thischart.cheight-(thischart.cheight*thischart.cpos[i]/100));
        thisctx.lineTo(thischart.clength/(iseconds/(i+1)),thischart.cheight-(thischart.cheight*thischart.cpos[i+1]/100));
        thisctx.strokeStyle = "white";
        thisctx.stroke();
    }
    thisctx.font = "20px Arial";
    thisctx.fillStyle = "rgb(31, 107, 1)";
    thisctx.fillText(thischart.defvalue, thischart.clength+5, thischart.cheight-(thischart.cheight*thischart.cpos[iseconds]/100));
}
window.addEventListener('load', newgraphs);
async function newgraphs(){
    var slider = document.getElementById("myRange");
    var output = document.getElementById("demo");
    slider.value=slider.min;
    output.innerHTML = slider.value;
    slider.oninput = function() {
        output.innerHTML = this.value;
        iminutes=this.value;
        iseconds=iminutes*2*60;
      }
    let charts = document.getElementById('charts');
    for (let i=0;i<3;i++){             
        let stringhead='<h2 id=h'+newchart[i].cname+'>'+newchart[i].cname+'</h2> ';
        let stringcanvas=('<canvas class="myChart" id='+newchart[i].cname+' width="'+(newchart[i].clength+100)
        +'px" height="'+newchart[i].cheight+'px"'
        +'>p</canvas>');
        charts.innerHTML =charts.innerHTML+stringhead+stringcanvas;
        for (let ik=0;ik<iseconds+5;ik++){ 
            newchart[i].cpos[ik]=0;
        }
        
    }
    
    console.log('ready')
}

function refresh() {   
    try{
    xmlhttp.open("GET", "message.dll");
    xmlhttp.send(); 
} catch(err) {
    xmlhttp.open("GET", "message - Copy.dll");
    xmlhttp.send(); 
}   
}




setInterval(refresh,500);









