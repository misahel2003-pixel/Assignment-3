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


console.log(newPrice(1500, 20))
console.log(newPrice(2000, 15))
console.log(newPrice(1200, 7))
console.log(newPrice('1000', 10))
console.log(newPrice(2000, 17.17))
console.log(newPrice(500, '5'))

