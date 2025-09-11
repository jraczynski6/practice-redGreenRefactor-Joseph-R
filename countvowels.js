function countVowels(str) {
    let vowelCount = 0;
    const vowels = "aeiou";

    //go through each character in str
    for (let i = 0; i < str.length; i++) {
        //lowercase to normalize str
        const char = str[i].toLowerCase();
        //check char against vowels
        if (vowels.includes(char)) {
            vowelCount++;
        }
    }
    //must return count or test fails
    return vowelCount;
}

module.exports = countVowels;