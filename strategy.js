'use strict';

// Signes reconnus par l'API.
const SIGNS = ['rock', 'paper', 'scissors'];

// bossLastSign : signe joué par le boss à la manche précédente.
// lastSign : dernier signe accepté depuis le lancement du bot, ou null.
// Retourne le signe à jouer pour la manche en cours.
function chooseSign(bossLastSign, lastSign) {
    if (bossLastSign === 'rock') {
        const sign = lastSign === 'scissors' ? 'rock' : 'scissors';
        return sign;
    } else if (bossLastSign === 'scissors') {
        const sign = lastSign === 'paper' ? 'scissors' : 'paper';
        return sign;
    } else if (bossLastSign === 'paper'){
        const sign = lastSign === 'rock' ? 'paper' : 'rock';
        return sign;
    } else {
        const sign = 'scissors';
        return sign;
    }
}

module.exports = {SIGNS, chooseSign};
