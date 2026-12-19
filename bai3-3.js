const compress = str => {
    const chars = Array.from(str);

    if (chars.length === 0) return str;

    let result = "";
    let currentChar = chars[0];
    let count = 1;

    for (let i = 1; i < chars.length; i++) {
        if (chars[i] === currentChar) {
            count++;
        } else {
            result += currentChar + count;
            currentChar = chars[i];
            count = 1;
        }
    }

    result += currentChar + count;

    return result.length < str.length ? result : str;
};

const charCount = str => {
    return Array.from(str.toLowerCase()).reduce((result, char) => {
        if (/\s/.test(char)) return result;

        result[char] = (result[char] || 0) + 1;

        return result;
    }, {});
};

const mostFrequentChar = str => {
    const entries = Object.entries(charCount(str));

    if (entries.length === 0) return "";

    return entries.reduce((max, current) => {
        return current[1] > max[1] ? current : max;
    })[0];
};

console.log(compress("aaabbbcccd"));
console.log(compress("abc"));
console.log(charCount("Hello World"));
console.log(mostFrequentChar("Hello World"));