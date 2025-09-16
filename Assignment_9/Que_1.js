// Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?
function variableScopes() {
  
  var a = 10;

  let b = 20;

  const c = 30;

  console.log("var:", a);
  console.log("let:", b);
  console.log("const:", c);
}

variableScopes();
