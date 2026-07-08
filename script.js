const checkBtn = document.getElementById("check-btn"); const textInput = document.getElementById("text-input");
const result = document.getElementById("result");

function inputCleaner(input) { 
    const unwantedRegex = /[^a-zA-Z0-9]/g; 
    const clearUnwanted = input.replace(unwantedRegex, ""); 
    const cleanText = clearUnwanted.split(" ").join("").toLowerCase(); return cleanText;
}

function isPalindrome(inputClean) { 
    const str = [...inputClean]; 
    const reversed = inputClean.split("").reverse().join(""); 
    const result = str.every((char, index) => char === reversed[index]);
    return result; 
}

function showResult(palindrome) { 
    if (palindrome === "") { 
        alert("Please input a value"); 
        return; 
    }
        const inputClean = inputCleaner(palindrome); const isPalindrom = isPalindrome(inputClean);
        
        if (isPalindrom) { 
            result.innerHTML = `${textInput.value} is a palindrome`; 
            result.classList.add("stylingResult");
        } 
        else { 
            result.innerHTML = `${textInput.value} is not a palindrome`; 
            result.classList.add("stylingResult"); 
        } 
}

checkBtn.addEventListener("click", () => { showResult(textInput.value); })