
// השרת בודק בעלות, שכנות, מספר חיילים שלם וחיובי והשארת חייל אחד לפחות במקור.
// השרת מפעיל את אלגוריתם הקרב. אם נכבשה מפקדה, המשחק מסתיים מיד. אחרת השלב משתנה ל־move.
// כדי לדלג על התקיפה שולחים לאותו endpoint:




export function attackHandller(sentSoldiers, defendingSoldiers) {

    const attackLuck = 0.6 + Math.random() * 0.4;
    const defenseLuck = 0.6 + Math.random() * 0.4;

    const attackPower = sentSoldiers * attackLuck;
    const defensePower = defendingSoldiers * defenseLuck;

    const warWinner = attackPower > defensePower

    let survivors;

    if (warWinner) {
        survivors = Math.max(
            1,
            Math.ceil(sentSoldiers * (attackPower - defensePower) / attackPower)
        );
    } else {
        survivors = Math.max(
            1,
            Math.ceil(defendingSoldiers * (defensePower - attackPower) / defensePower)
        );
    }

    return{survivors,warWinner}

}



