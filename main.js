// Task 1: Change page background to yellow
const btnBgYellow = document.getElementById('btn-bg-yellow');
if (btnBgYellow) {
  btnBgYellow.addEventListener('click', () => {
    document.body.style.backgroundColor = 'yellow';
  });
}

// Task 2: Make paragraph text red
const p2 = document.getElementById('p2');
const btnP2Red = document.getElementById('btn-p2-red');
if (p2 && btnP2Red) {
  btnP2Red.addEventListener('click', () => {
    p2.style.color = 'red';
  });
}

// Task 3: Enlarge a button by changing its width
const btnGrow = document.getElementById('btn-grow');
if (btnGrow) {
  btnGrow.addEventListener('click', () => {
    btnGrow.style.width = '260px';
  });
}

// Task 4: Add solid black border to a div
const div4 = document.getElementById('div4');
const btnDiv4Border = document.getElementById('btn-div4-border');
if (div4 && btnDiv4Border) {
  btnDiv4Border.addEventListener('click', () => {
    div4.style.border = '2px solid black';
  });
}

// Task 5: Change the button's background to green
const btnGreenBg = document.getElementById('btn-green-bg');
if (btnGreenBg) {
  btnGreenBg.addEventListener('click', (e) => {
    const button = e.currentTarget;
    if (button && button.style) {
      button.style.backgroundColor = 'green';
      button.style.color = 'white';
      button.style.borderColor = 'green';
    }
  });
}

// Task 6: Enlarge a heading's font size
const heading6 = document.getElementById('heading6');
const btnHeading6Bigger = document.getElementById('btn-heading6-bigger');
if (heading6 && btnHeading6Bigger) {
  btnHeading6Bigger.addEventListener('click', () => {
    heading6.style.fontSize = '2.2rem';
  });
}

// Task 7: Give an image a solid border
const img7 = document.getElementById('img7');
const btnImg7Border = document.getElementById('btn-img7-border');
if (img7 && btnImg7Border) {
  btnImg7Border.addEventListener('click', () => {
    img7.style.border = '3px solid #000';
  });
}

// Task 8: Make button text white and background black
const btnInvertColors = document.getElementById('btn-invert-colors');
if (btnInvertColors) {
  btnInvertColors.addEventListener('click', (e) => {
    const button = e.currentTarget;
    if (button && button.style) {
      button.style.backgroundColor = '#000';
      button.style.color = '#fff';
      button.style.borderColor = '#000';
    }
  });
}

// Task 9: Make paragraph text italic
const p9 = document.getElementById('p9');
const btnItalicize = document.getElementById('btn-italicize');
if (p9 && btnItalicize) {
  btnItalicize.addEventListener('click', () => {
    p9.style.fontStyle = 'italic';
  });
}

// Task 10: Change a div's background to lightblue
const div10 = document.getElementById('div10');
const btnDiv10Bg = document.getElementById('btn-div10-bg-lightblue');
if (div10 && btnDiv10Bg) {
  btnDiv10Bg.addEventListener('click', () => {
    div10.style.backgroundColor = 'lightblue';
  });
} 