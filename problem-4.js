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


console.log(gonoVote(["ha", "na", "ha", "na"]));
console.log(gonoVote(["ha", "na", "na"]));
console.log(gonoVote(["ha", "ha", "ha", "na"]));
console.log(gonoVote("ha, na"));
console.log(gonoVote(12345));