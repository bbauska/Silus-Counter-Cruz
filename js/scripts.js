/* /js/scripts.js in github Silus-Counter-Cruz making silus-counter-Cruz.bauska.org */
/* Dec 18, 2025 = 2,000 (xx hours approx)
*/
let counter = 2000;
/* was 2,000 Dec 18, 2025
  all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('clicker').onclick = count;
})
