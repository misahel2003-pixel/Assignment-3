function  analyzeText(str) {
          // You have to write your code here
 

        if(typeof str !== 'string'){
            return 'Invalid';
        }

        const trimmed = str.trim();

          if(trimmed.length === 0){
            return 'Invalid';
          }

          let longest = '';
        const words = trimmed.split(/\s+/);

          for(let word of words){
            if(word.length > longest.length){
                longest = word;
            }
          }

          const token = words.join('').length;

          return {
            longwords: longest,
            token: token
          };

}


console.log(analyzeText("I am a little honest person"));
console.log(analyzeText("Hello world"));
console.log(analyzeText("Keep coding keep shining"));
console.log(analyzeText(12345));
console.log(analyzeText("Programming is fun"));
console.log(analyzeText("A quick brown fox"));
console.log(analyzeText(" "));