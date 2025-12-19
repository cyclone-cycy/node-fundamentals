const fs = require('fs');

// Blocking , synchronouns way 
const textIn = fs.readFileSync('../../1-node-farm/final/txt/input.txt', 'utf-8');
console.log(textIn);

const textOut = `This is what we know about the avocado: ${textIn}. \nCreated on ${Date.now()}`;
fs.writeFileSync('../../1-node-farm/final/txt/output.txt', textOut);
console.log('File written!');

//Non- Blocking, Asynchronous way
//Normal callbacks
fs.readFile('../../1-node-farm/final/txt/start.txt', 'utf-8', (err, data1) => {
    if (err) return console.log('ERROR! 💀')
    console.log(data1);
});
console.log('Will read file!')

//Nested callbacks

fs.readFile('../../1-node-farm/final/txt/start.txt', 'utf-8', (err, data1) => {
    fs.readFile(`../../1-node-farm/final/txt/${data1}.txt`, 'utf-8', (err, data2) => {
        console.log(data2);
    });
});
console.log('Will read file! 🦦')


// Nested callbacks with multiple files
fs.readFile('../../1-node-farm/final/txt/start.txt', 'utf-8', (err, data1) => {
    fs.readFile(`../../1-node-farm/final/txt/${data1}.txt`, 'utf-8', (err, data2) => {
        console.log(data2);
    });
    fs.readFile(`../../1-node-farm/final/txt/append.txt`, 'utf-8', (err, data3) => {
        console.log(data3);
    });
});
console.log('Will read file!🥳')


//Nested callbacks with multiple files and writing to a file
fs.readFile('../../1-node-farm/final/txt/start.txt', 'utf-8', (err, data1) => {
    fs.readFile(`../../1-node-farm/final/txt/${data1}.txt`, 'utf-8', (err, data2) => {
        console.log(data2);

        fs.readFile(`../../1-node-farm/final/txt/append.txt`, 'utf-8', (err, data3) => {
            console.log(data3);

            fs.writeFile('../../1-node-farm/final/txt/final.txt', `${data2}\n${data3}`, 'utf-8', err => {
                console.log("Your file has been written!🤩")
            })
        });
    });
});
console.log('Will read file!')
