const isPalindrome = str => {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  const check = (left, right) => {
    if (left >= right) {
      return true;
    }

    if (cleanStr[left] !== cleanStr[right]) {
      return false;
    }

    return check(left + 1, right - 1);
  };

  return check(0, cleanStr.length - 1);
};

console.log(isPalindrome("level"));                          
console.log(isPalindrome("A man, a plan, a canal: Panama")); 
console.log(isPalindrome("hello"));                          
