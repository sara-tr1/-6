function buy(name,price){location.href="checkout.html?cat="+encodeURIComponent(name)+"&price="+price;}
const params=new URLSearchParams(location.search),cat=params.get("cat"),price=params.get("price");
if(document.getElementById("selected")&&cat)document.getElementById("selected").textContent=cat+" - $"+price;
function order(e){e.preventDefault();if(!cat)return alert("Select a cat first!");alert("Order confirmed!");location.href="index.html";}
document.querySelectorAll("header,h2,p,img,.card,form,footer").forEach((el,i)=>el.animate([{opacity:0,transform:"translateY(30px)"},{opacity:1,transform:"translateY(0)"}],{duration:800,delay:i*100,fill:"backwards"}));