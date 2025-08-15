let inp=document.getElementById("inp");
let btns=document.querySelectorAll(".btn");
let ans="";
let arr=Array.from(btns);
arr.forEach(btn=>{
    btn.addEventListener('click',(e)=>{
        if(e.target.innerHTML=='='){
            if(ans=="") inp.value="0";
            else{
                ans=eval(ans);
                inp.value=ans;
            }
            // ans="";
        }
        else if(e.target.innerHTML=='AC'){
            ans="";
            inp.value=0;
        }
        else if(e.target.innerHTML=='DEL'){
            ans=ans.substring(0,ans.length-1);
            inp.value=ans;
        }
        else{
            ans=ans+e.target.innerHTML;
            inp.value=ans;
        }
    })
});
