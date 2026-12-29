const path = require('path');

const myPath = 'C:/Users/risha/OneDrive/Desktop/NodeJSTut/pathModule.js';

const pathObj ={
    filename : path.basename(myPath),
    foldername : path.dirname(myPath),
    fileExtesnion : path.extname(myPath),
    absoluteOrNot : path.isAbsolute(myPath),
    detailInfo : path.parse(myPath)
}

console.groupCollapsed(pathObj);