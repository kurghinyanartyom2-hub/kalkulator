let g = false
document.getElementById("bt1").addEventListener("click", () => {
    document.getElementById("inp").value += "1";
     g = true
   });
   document.getElementById("bt2").addEventListener("click", () => {
       document.getElementById("inp").value += "2";
       g = true
      });
      document.getElementById("bt3").addEventListener("click", () => {
       document.getElementById("inp").value += "3";
       g = true
      });
      document.getElementById("bt4").addEventListener("click", () => {
       document.getElementById("inp").value += "4";
       g = true
      });
      document.getElementById("bt5").addEventListener("click", () => {
document.getElementById("inp").value += "5";
g = true
});
document.getElementById("bt6").addEventListener("click", () => {
document.getElementById("inp").value += "6";
g = true
});
document.getElementById("bt7").addEventListener("click", () => {
document.getElementById("inp").value += "7";
g = true
});
document.getElementById("bt8").addEventListener("click", () => {
document.getElementById("inp").value += "8";
g = true
});
document.getElementById("bt9").addEventListener("click", () => {
document.getElementById("inp").value += "9";
g = true
});
document.getElementById("bt10").addEventListener("click", () => {
document.getElementById("inp").value += "10";
g = true
});
document.getElementById("bt11").addEventListener("click", () => {
if(g == true){document.getElementById("inp").value += "+";}
g = false
});
document.getElementById("bt12").addEventListener("click", () => {
if(g == true){document.getElementById("inp").value += "/";}
g = false
});
document.getElementById("bt13").addEventListener("click", () => {
if(g == true) {document.getElementById("inp").value += "*";}
g = false

});
document.getElementById("bt14").addEventListener("click", () => {
if(g == true){document.getElementById("inp").value += "-";}
g = false
});
document.getElementById("bt15").addEventListener("click", () => {
if(g == true){document.getElementById("inp").value =
eval(document.getElementById("inp").value
);
}});
document.getElementById("bt16").addEventListener("click", () => {
document.getElementById("inp").value = ""
g = false
});
                 