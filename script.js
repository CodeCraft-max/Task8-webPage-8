const input = document.getElementById("inputField");
const keyText = document.getElementById("key");
const codeText = document.getElementById("code");

input.addEventListener("keyup", function(event){

    keyText.textContent = event.key;
    codeText.textContent = event.keyCode;

    console.log("Key:", event.key);
    console.log("Key Code:", event.keyCode);

});