const RATES = {'SAVE10': 0.1, 'SAVE20': 0.2 }
function applyPromoCode(price, code) {
    if (typeof price !== 'number' || price < 0 || Number.isNaN(price)) {
        throw new RangeError('Prix invalide');
    }
    const rate = Object.hasOwn(RATES, code) ? RATES[code] : 0;
     return Math.round(price * (1 - rate) * 100) / 100;

} 
module.exports = { applyPromoCode }