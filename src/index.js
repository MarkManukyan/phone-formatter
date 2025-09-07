import PhoneFormatter from './PhoneFormatter';

// Demo example
const formatter = new PhoneFormatter();
console.log('Phone formatting examples:');
console.log('8 (927) 000-00-00:', formatter.formatPhone('8 (927) 000-00-00'));
console.log('+7 960 000 00 00:', formatter.formatPhone('+7 960 000 00 00'));
console.log('+86 000 000 0000:', formatter.formatPhone('+86 000 000 0000'));