let options = {
  // Numbers
  0: "@Xy7#", 1: "!Zk9$", 2: "%Ab3*", 3: "#Cd5&", 4: "^Ef2@", 
  5: "&Gh8!", 6: "*Ij4%", 7: "$Kl6^", 8: "!M&0#", 9: "@Op1*",
  
  // Lowercase letters
  a: "#Qr2$", b: "%St4@", c: "&Uv6!", d: "*Wx8^", e: "@Yz0#", 
  f: "!Ab9$", g: "%Cd1*", h: "#Ef3&", i: "^Gh5@", j: "&Ij7!", 
  k: "*Kl9%", l: "$Mn2^", m: "!Op4#", n: "@Qr6*", o: "#St8$", 
  p: "%Uv0@", q: "&Wx2!", r: "*Yz4^", s: "@Ab6#", t: "!Cd8$", 
  u: "%Ef0*", v: "#Gh2&", w: "^Ij4@", x: "&Kl6!", y: "*Mn8%", 
  z: "$Op0^",
  
  // Uppercase letters
  A: "!Qr2#", B: "@St4*", C: "%Uv6$", D: "&Wx8@", E: "*Yz0!", 
  F: "#Ab2^", G: "!Cd4#", H: "@Ef6*", I: "%Gh8$", J: "&Ij0@", 
  K: "*Kl2!", L: "$Mn4^", M: "!Op6#", N: "@Qr8*", O: "%St0$", 
  P: "&Uv2@", Q: "*Wx4!", R: "#Yz6^", S: "!Ab8#", T: "@Cd0*", 
  U: "%Ef2$", V: "&Gh4@", W: "*Ij6!", X: "$Kl8^", Y: "!Mn0#", 
  Z: "@Op2*",
  
  // Basic symbols row 1
  "`": "#Bc7$", "~": "%De9@",
  
  // Number row symbols
  "!": "&Fg1!", "@": "*Hi3^", "#": "@Jk5#", "$": "!Lm7$", 
  "%": "%No9@", "^": "#Pq0*", "&": "+Rt2$", "*": "-Su4@",
  
  // Parentheses
  "(": "_Vw6!", ")": "=Xy8%",
  
  // Hyphen and underscore
  "-": "|Za0#", "_": "~Bc2$",
  
  // Equal and plus
  "=": "£De4@", "+": "?Fg6!",
  
  // Brackets
  "[": "^Hi8#", "]": "&Jk0$", "{": "*Lm2%", "}": "=No4&",
  
  // Pipe and backslash
  "|": "+Pq6@", "\\": "-Rs8$",
  
  // Colon and semicolon
  ":": "_Tu0!", ";": "=Vw2%",
  
  // Quotes
  "'": "|Xy4#", '"': "~Za6$",
  
  // Comma and period
  ",": "£Bc8@", ".": "?De0!",
  
  // Slash and question mark
  "/": "^Fg2#", "?": "&Hi4$",
  
  // Less than and greater than
  "<": "*Jk6%", ">": "=Lm8&",
};

function encrypt(str) {
  let encryptedString = "";
  let strArray
  if(typeof str === 'number'){
    strArray = str.toString().split("")
  }
  else strArray = str.split("");
  for (let i = 0; i < strArray.length; i++) {
    for (let j = 0; j < Object.keys(options).length; j++) {
      if (strArray[i] === Object.keys(options)[j]) {
        encryptedString += shuffle(options[Object.keys(options)[j]]);
      }
    }
  }
  return encryptedString;
}
function decrypt(str) { // takes string as input only
    if(str === ''){
        return ''
    }
  let master = [];
  let temp = [];
  let strArray = [...str];
  let Result_Array = [];
  for (let i = 0; i < strArray.length; i++) {
    if (temp.length < options[0].length) {
      temp.push(strArray[i]);
    }
    if (temp.length === options[0].length) {
      master.push([...temp]);
      temp = [];
    }
  }
  for (let i = 0; i < master.length; i++) {
    for (let j = 0; j < Object.keys(options).length; j++) {
      if (isEqual(master[i].join(""), options[Object.keys(options)[j]])) {
        Result_Array.push(Object.keys(options)[j]);
      }
    }
  }
  if(Result_Array.length === 0){
   return NaN
  }
  return Result_Array.join("");
}

function shuffle(str) {
  let temp = [...str];
  let result = [];
  for (let i = 0; i < str.length; i++) {
    let randomIndex = Math.floor(Math.random() * temp.length);
    result.push(temp[randomIndex]);
    temp.splice(randomIndex, 1);
  }
  return result.join("").trim();
}
function isEqual(str1, str2) {
let arr1 = Array.from(str1);
let arr2 = Array.from(str2);
  if (arr1.length !== arr2.length) {
    return false;
  }
  let sortedArr1 = arr1.slice().sort()
  let sortedArr2 = arr2.slice().sort()
  for (let i = 0; i < sortedArr1.length; i++) {
      if(sortedArr1[i] !== sortedArr2[i]){
        return false
      }
    }
  return true;
}


