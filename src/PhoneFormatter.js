export default class PhoneFormatter {
  formatPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.startsWith('8') && cleaned.length === 11) {
      return `+7${cleaned.slice(1)}`;
    } else if (cleaned.startsWith('7') && cleaned.length === 11) {
      return `+${cleaned}`;
    } else {
      return `+${cleaned}`;
    }
  }
}