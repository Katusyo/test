const analyzeArray = (arr) => {
    let sum = 0;
    const object = {
        average: 0,
        min: 0,
        max: 0,
        length: 0
    };
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (i === 0) {
            object.min = arr[i];
            object.max = arr[i];
                } else {
                    if (arr[i] < object.min) {
                        object.min = arr[i];
                    }
                    if (arr[i] > object.max) {
                        object.max = arr[i];
                    }
                }
    }
    object.average = sum / arr.length;
    object.length = arr.length;
    return object;
};
module.exports = analyzeArray;