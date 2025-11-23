// ==========================
// Uppgift 2 – Variabler och scope
// ==========================

{
  var varInBlock = 'var i block';
  let letInBlock = 'let i block';
  const constInBlock = 'const i block';

  console.log('Inne i blocket – varInBlock:', varInBlock);
  console.log('Inne i blocket – letInBlock:', letInBlock);
  console.log('Inne i blocket – constInBlock:', constInBlock);
}

// Här fungerar bara varInBlock, för var är inte blockscope:
console.log('Utanför blocket – varInBlock:', varInBlock);

// De två nedan skulle krascha om vi tog bort kommentarerna,
// eftersom let/const är blockscope.
// console.log('Utanför blocket – letInBlock:', letInBlock);
// console.log('Utanför blocket – constInBlock:', constInBlock);

/* Reflektion uppgift 2
  1) Beskriv hur var, let och const skiljer sig gällande block.
     var är inte blockscope – den kan användas även utanför blocket.
let är blockscope – den gäller bara inne i blocket.
const är också blockscope som let, men värdet kan inte ändras.


  2) Reflektera över vad som händer vid olika placering av console.log()
     (före blocket, i blocket, efter blocket).
     Om jag skriver console.log före blocket och försöker logga variablerna får jag fel,
      eftersom de inte är deklarerade där än. Inne i blocket fungerar console.log för var, let och const eftersom de är tillgängliga där de skapas.
       Efter blocket fungerar bara var i console.log, eftersom var inte är blockscope, medan let och const ger fel utanför blocket.

*/
// ==========================
// Uppgift 3 – Jämförelser och specialvärden
// ==========================

console.log("'3' == 3:", '3' == 3);
console.log("'3' === 3:", '3' === 3);

console.log('NaN === NaN:', NaN === NaN);
console.log('null == undefined:', null == undefined);
console.log('null === undefined:', null === undefined);

// Ternary operator – testa om undefined är truthy eller falsy
const undefinedCheck = undefined ? 'truthy' : 'falsy';
console.log('undefined är:', undefinedCheck);

/* Reflektion uppgift 3
  1) Förklara output för == och === och hur de skiljer sig.
     == jämför värden och gör automatisk typkonvertering, därför kan t.ex. '3' == 3 bli true. 
=== jämför både värde och typ utan konvertering, därför blir '3' === 3 false eftersom en sträng och ett tal inte är samma typ. 
Outputen visar alltså att == är “lösare” medan === är strikt och mer exakt.


  2) Förklara vad som händer när ett uttryck står för sig självt i en ternary operator
     eller i en if-sats.
     När ett uttryck står för sig självt i en ternary-operator eller i en if-sats tolkas det som true eller false.
     JavaScript försöker alltså inte “skriva ut” värdet, utan avgör bara om uttrycket är truthy eller falsy och väljer väg utifrån det.

  3) Förklara vad NaN, undefined och null representerar.
     NaN betyder “Not a Number” och används när ett talresultat inte går att räkna ut. 
undefined betyder att en variabel finns men inte har fått något värde än. 
null betyder att något medvetet är satt till “inget” – alltså ett tomt eller avsiktligt nollvärde.

*/
// ==========================
// Uppgift 4 – Funktioner
// ==========================

// 1. Funktion greet som tar en parameter (name)
function greet(name) {
  console.log('Inne i greet, parameter name:', name);
  return 'Hej ' + name;
}

// 2. Anropa funktionen med ett valfritt argument
const greeting1 = greet('Hassan'); // byt gärna till ditt eget namn
console.log('greeting1:', greeting1);

// 3. Global variabel med samma namn som parametern (name)
let name = 'Lisa'; // byt till vad du vill
console.log('Global name direkt efter deklaration:', name);

// Anropa greet med den globala variabeln
const greeting2 = greet(name);
console.log('greeting2 (greet(name) med global name):', greeting2);

// Funktion som skuggar den globala variabeln med en lokal
function showNames() {
  console.log('Inne i showNames, global name är fortfarande tillgänglig via namnbyten utanför.');
  let name = 'Lokal name i showNames';
  console.log('Inne i showNames, lokalt name:', name);
}

showNames();

console.log('Global name efter showNames():', name);

/* Reflektion uppgift 4
  1) Beskriv skillnaden mellan:
     - funktionsdeklaration (function greet() {...})
     - funktionsuttryck (const fn = function () {...})
     - arrowfunktion (const fn = () => {...})
     Och varför du valde funktionsdeklaration här.
     En funktionsdeklaration (function greet() {...}) skapas direkt när filen laddas och kan anropas både före och efter att den skrivits i koden. 
     Ett funktionsuttryck (const fn = function() {...}) sparas i en variabel och kan bara användas efter raden där det definieras. 
     En arrowfunktion (const fn = () => {...}) är en kortare syntax och beter sig som ett funktionsuttryck, men saknar eget this. 
     Jag valde funktionsdeklaration eftersom den är tydligast och kan anropas direkt utan att tänka på positionen i koden.


  2) Reflektera över varifrån du kan anropa funktioner
     (innan/efter de har skapats) och hur det skiljer sig mellan
     funktionsdeklaration och t.ex. funktionsuttryck/arrowfunktion.
     En funktionsdeklaration kan anropas både före och efter att den står i koden eftersom den hoistas, alltså lyfts upp av JavaScript när scriptet startar.
      Funktionsuttryck och arrowfunktioner hoistas inte på samma sätt – variabeln skapas men får inget värde förrän raden körs.
       Därför kan man bara anropa dem efter att de definierats.
       Det gör att placeringen i filen spelar större roll för funktionsuttryck och arrowfunktioner än för vanliga funktionsdeklarationer.


  3) Förklara vad som händer om du ändrar variabeln/parametern name
     i olika situationer:
     - inne i greet (parametern)
     - globalt (let name = ...)
     - inne i showNames (lokal let name)
     Hur påverkar det utskrifterna?
     Om jag ändrar parametern name inne i greet påverkar det bara det lokala värdet i funktionen, inte den globala variabeln.
      Den globala variabeln let name = ... styr vad som skrivs ut överallt där jag använder name utanför funktionerna.
       När jag skriver let name = ... inne i showNames skapas en ny lokal variabel som “skuggar” den globala name inne i just den funktionen.
        Utskrifterna visar alltså olika värden beroende på om det är den lokala parametern, den lokala variabeln i showNames eller den globala variabeln som används.


  4) Förklara skillnaden mellan:
     - parameter (t.ex. name i function greet(name) { ... })
     - argument (värdet du skickar in, t.ex. 'Hassan')
     - variabel (ett namn som pekar på ett värde, t.ex. let name = 'Lisa')
     En parameter är det namn som används i funktionsdefinitionen för att ta emot ett värde, t.ex. name i function greet(name). 
     Ett argument är det faktiska värdet man skickar in när man anropar funktionen, t.ex. 'Hassan'.
      En variabel är ett namn som pekar på ett värde någonstans i koden, t.ex. let name = 'Lisa', och den kan användas oberoende av funktioner.

*/
