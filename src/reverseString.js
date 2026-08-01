function reverse(str) {
    const backWords = str.split('').reverse().join('');
    return backWords;
}
module.exports = reverse;