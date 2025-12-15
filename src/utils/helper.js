const mongoose = require("mongoose");
 
const convertStringToObjectId = (id) => {
        return new mongoose.Types.ObjectId(id);
}
const isArrayAndLengthMoreThanZero = (array) => {
    if(Array.isArray(array) && array.length >0) return true;
    return false;
}
module.exports = {
    convertStringToObjectId,
    isArrayAndLengthMoreThanZero
}

