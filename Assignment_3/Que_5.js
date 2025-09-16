// write a function to replace wrong word with correct word in any sentence.
// Like this - Correctfn(string, wrong, correct)
// Use String.replace in function

function Correctfn(sentence, wrong, correct) {
    
    return sentence.replace(wrong, correct);
}


let str = "I love Javascipt programming";
let result = Correctfn(str, "Javascipt", "JavaScript");

console.log(result); 