/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      type: "input",
      name: "resp",
      message: "coloca el url",
    },
  ])
  .then((answers) => {
    const url = answers.resp;

    fs.writeFile("URL.txt", url, (err) => {
      if (err) throw err;
      console.log('The "data to append" was appended to file!');
    });

    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream("imagenqr.png"));

  })
  .catch((error) => {
    if (error.isTtyError) {
      console.log(error)
    } else {
        console.log(error)
    }
  });
