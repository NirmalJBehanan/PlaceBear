const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2")
const button = document.getElementById("button");
const DivImg = document.getElementById("div1");
button.addEventListener("click", (e) => {
    e.preventDefault();
    
    image(input1.value,input2.value);
})

async function image(id1,id2) {
    try {
  
        DivImg.innerHTML = `<img class="img1" src="https://placebear.com/${id1}/${id2}.jpg">`;
    
}
    catch (error) {
        DivImg.innerHTML = "<p>error in loading data</p>"
    }
}
