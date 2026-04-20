const fs = require("fs");

//mkdir

// if (!fs.existsSync("docs")) {
//     fs.mkdir("docs", (err) => {
//         if (err) {
//             console.log(err);
//         }
//         console.log("Directory created successfully");
//     });
// } 
// else {
//     console.log("Directory already exists");
// } 

//writeFile

// fs.writeFile("docs/file.txt", "My name is Srushti", (err) => {
//     if (err) {
//         console.log(err);
//     }
//     console.log("File created successfully");
// });   

//readfile

// fs.readFile("docs/file.txt", "utf-8",    (err, data) => {
//     if (err) {
//         console.log(err.message);
//     }
//     console.log(data.toString());
// }); 

//delete file
// if (fs.existsSync("docs/file.txt")){
//     fs.unlink("docs/file.txt", (err) => {
//         if (err) {
//             console.log(err.message);
//         }
//         else {
//             console.log("file deleted");
//         }
//         });
//     }


//remove the directory
if (fs.existsSync("docs")) {
    fs.rmdir("docs", (err) => {
        if (err) {
            console.log(err.message);
        }
        else {
            console.log("Directory deleted successfully");
        }
    });
}
    


