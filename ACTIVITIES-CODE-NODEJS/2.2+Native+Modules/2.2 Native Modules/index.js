const fs = require("fs");

// fs.writeFile("mensaje.txt", "jose en node js", (err) => {
//   if (err) throw err;
//   console.log('The "data to append" was appended to file!');
// });


fs.readFile('mensaje.txt', 'utf8',(err, data) => {
  if (err) throw err;
  console.log(data);
}); 
