// Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).

function rectangleArea(rect) {
  return rect.width * rect.height;
}

let rect = { width: 10, height: 5 };
console.log(rectangleArea(rect)); 
