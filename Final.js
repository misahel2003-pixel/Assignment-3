/*-----Problem-1------*/ 

/*function signature/sample */
function newPrice(currentPrice , discount ) {
          

        const discountAmount = (currentPrice * discount) / 100;
        const price = currentPrice - discountAmount;

         if(typeof currentPrice !== 'number' || typeof discount !== 'number'){
            return 'Invalid';
         } 

         if(discount < 0 || discount > 100){
            return 'Invalid'
         }

         return price.toFixed(3)
}


/*-----Problem-3-----*/ 

/*function signature/sample */
function validOtp(otp) {
          

          if(typeof otp !== 'string'){
            return 'Invalid';
          }

          if(otp.length === 8 && otp.startsWith('ph-')){
            return true;
          }
          else{
          return false;
          }
          
}

/*-----Problem-3-----*/ 

/*function signature/sample */
function finalScore (omr) {
          //write your code here

          const {right,wrong,skip} = omr;

          if(typeof omr !== 'object' || Array.isArray(omr) || omr === null){
            return 'Invalid'
          }
        
          if(
            typeof right !== 'number' ||
            typeof wrong !== 'number' ||
            typeof skip !== 'number'
          ){
            return 'Invalid';
          }

          if(right + wrong + skip !== 100){
            return 'Invalid';
          }

          const score = (right*1)-(wrong*0.5);
          return Math.round(score);
}

/*-----Problem-4------*/ 

function gonoVote(array) {
          //write your code here

          let ha = 0;
          let na = 0;

          if(!Array.isArray(array)){

            return 'Invalid';
          }

          for(let vote of array){
            if(vote === 'ha') ha++;
            else if(vote === 'na') na++;
          }

          if(ha > na) return true;
          if(ha === na) return 'equal';
          else{
            return false;
          }
}

/*------Problem-5------*/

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

