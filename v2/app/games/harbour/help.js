/* v2/app/games/harbour/help.js: How to do it, for every level of The Harbour Pilot: 2-3 plain steps and one worked example on other numbers.
   The game shows it when he taps How to do it, and again (with the item's own why line) when the same mistake comes twice (teach again).
   A step never says the answer of his own item: each level has two examples, and the game shows the one that does not hold his answer (the test checks it). */
(function () {
  var H = {
    T1: [['The lock gauge has 10 big marks.', 'Each big mark is one tenth: 0.1.', 'Fill up to the right big mark.'], ['Example: 0.4 is 4 tenths. Fill up 4 big marks.', 'Example: 0.8 is 8 tenths. Fill up 8 big marks.']],
    T2: [['Each big mark is a tenth. Between two big marks are 10 small marks.', 'Each small mark is one hundredth: 0.01.', 'The first digit after the point is the big marks. The next digit is the small marks.'],
      ['Example: 0.36 is 3 big marks and 6 small marks.', 'Example: 0.61 is 6 big marks and 1 small mark.']],
    T3: [['Dollars go before the point.', 'Cents go after the point, always in 2 places.', 'Dimes are tenths. Pennies are hundredths.'], ['Example: 4 dollars and 8 cents is $4.08, not $4.8.', 'Example: 2 dollars and 9 cents is $2.09, not $2.9.']],
    K1: [['After the point: tenths, then hundredths, then thousandths.', 'One digit in each place.', 'No tenths? Write 0 in the tenths place.'], ['Example: 0.704 is 7 tenths, 0 hundredths and 4 thousandths.', 'Example: 0.058 is 0 tenths, 5 hundredths and 8 thousandths.']],
    K2: [['Look at the tenths first. More tenths is higher.', 'Same tenths? Look at the hundredths, then the thousandths.', 'A longer number is not always bigger.'], ['Example: 0.6 is higher than 0.59. 6 tenths is more than 5 tenths.', 'Example: 0.3 is higher than 0.28. 3 tenths is more than 2 tenths.']],
    Q1: [['Write both numbers with the points in one line.', 'Give the short one zeros: 0.4 is 0.40.', 'Add or take away, and keep the point in the line.'], ['Example: 1.07 + 0.3 = 1.07 + 0.30 = 1.37.', 'Example: 2.05 + 0.6 = 2.05 + 0.60 = 2.65.']],
    Q2: [['Write the points in one line.', 'A whole number has a point at its end: 9 is 9.00.', 'Add or take away as usual. The point goes straight down.'], ['Example: $6 − $2.15 = $6.00 − $2.15 = $3.85.', 'Example: $8 − $4.35 = $8.00 − $4.35 = $3.65.']],
    C1: [['Times 10, 100 or 1000: the point moves right, 1, 2 or 3 places.', 'Divided by 10, 100 or 1000: the point moves left, 1, 2 or 3 places.', 'Count the zeros. Fill empty places with 0.'],
      ['Example: 0.27 × 100 = 27. 805 ÷ 1000 = 0.805.', 'Example: 0.43 × 10 = 4.3. 62 ÷ 100 = 0.62.']],
    C2: [['Multiply as if there were no points.', 'Count the digits after the points in the numbers.', 'Put that many digits after the point in the answer.', 'Dividing by a whole number? Put the point in the answer right above the point in the number.'],
      ['Example: 2.3 × 0.4: 23 × 4 = 92. Two places: 0.92.', 'Example: 1.6 × 0.3: 16 × 3 = 48. Two places: 0.48.']],
    M1: [['Multiply as if there were no points.', 'Count the places after the points: add them up.', 'Put that many places in the answer. Use 0 if you need more.'], ['Example: 0.7 × 0.1: 7 × 1 = 7. Two places: 0.07.', 'Example: 0.3 × 0.3: 3 × 3 = 9. Two places: 0.09.']],
    M2: [['Make the number you divide by a whole number: move its point right.', 'Move the other point the same number of places.', 'Divide as usual.'], ['Example: 3.6 ÷ 0.9 = 36 ÷ 9 = 4.', 'Example: 4.2 ÷ 0.7 = 42 ÷ 7 = 6.']],
    P1: [['Percent means out of 100.', 'Make the fraction out of 100: times the top and bottom by the same number.', 'Fill to that many small marks.'], ['Example: 2/50 = 4/100 = 4%.', 'Example: 3/20 = 15/100 = 15%.']],
    P2: [['Percent means out of 100.', 'A decimal to a percent: the hundredths are the percent.', 'A percent to a decimal: write it as hundredths.'], ['Example: 0.08 = 8%. 64% = 0.64.', 'Example: 0.09 = 9%. 52% = 0.52.']],
    N1: [['A fraction is top ÷ bottom.', 'Put a point and zeros after the top, then divide.', 'Stop when the remainder is 0.'], ['Example: 3/16 = 3 ÷ 16 = 0.1875.', 'Example: 5/16 = 5 ÷ 16 = 0.3125.']],
    N2: [['Divide the top by the bottom.', 'Watch the remainders.', 'If a remainder gets to 0, the decimal ends.', 'If a remainder comes back, the same digit comes back again and again. It repeats.'], ['Example: 3/8 = 0.375. The remainder gets to 0, so it ends.', 'Example: 1/6 = 0.1666... The remainder 4 comes back, so 6 repeats.']]
  };
  /* example(lv, ans): the first example that does not hold his own answer as a number */
  function example(lv, ans) { var e = (H[lv] || [[], ['', '']])[1]; ans = String(ans == null ? '' : ans);
    var has = function (t) { return !!ans && (' ' + t.replace(/[$%,]/g, ' ') + ' ').split(/[^0-9.]+/).some(function (w) { return w.replace(/\.+$/, '') === ans; }); };
    return has(e[0]) ? e[1] : e[0]; }
  window.HARHELP = { steps: function (lv) { return (H[lv] || [[], []])[0]; }, example: example, all: H };
})();
