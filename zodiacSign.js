'use strict'
const userNameInput = document.getElementById('userName');
const zodiacsignButton = document.getElementById('zodiacSign');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

zodiacsignButton.addEventListener(
  'click',
  () => {
    const userName = userNameInput.value;
    if (userName.length === 0) {
      return;
    }

resultDivision.innerText = '';
const heading = document.createElement('h3');
heading.innerText = '診断結果';
resultDivision.appendChild(heading);

const paragraph = document.createElement('p');
const result = zodiacSign(userName);
paragraph.innerText = result;
resultDivision.appendChild(paragraph);

tweetDivision.innerText = '';
const anchor = document.createElement('a');
const hrefValue =
  'https://x.com/intent/tweet?button_hashtag=' +
  encodeURIComponent('今日のあなたの運勢は？') +
  '&ref_src=twsrc%5Etfw'

  anchor.setAttribute('href', hrefValue);
  anchor.setAttribute('class', 'twitter-hashtag-button');
  anchor.setAttribute('data-text', result);
  anchor.innerText = 'Tweet #今日のあなたの運勢は？';

  tweetDivision.appendChild(anchor);

  const script = document.createElement('script');
  script.setAttribute('src', 'https://platform.twitter.com/widgets.js');
  tweetDivision.appendChild(script);
  }
);

userNameInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter'){
      zodiacsignButton.dispatchEvent(new Event('click'))
    }
  }
)

const answers = [
  '###userName###の今日の運勢は、仕事でこれまでの成果が実るでしょう。',
  '###userName###の今日の運勢は、ふとした時にアイディアが出てくるでしょう。',
  '###userName###の今日の運勢は、新たな発見により物事が進むでしょう。',
  '###userName###の今日の運勢は、美味しいものを食べると気分が晴れるでしょう。',
  '###userName###の今日の運勢は、用心深く物事を見ることで新たな発見があるでしょう',
  '###userName###の今日の運勢は、これまでの壁を乗り越えることができるでしょう。',
  '###userName###の今日の運勢は、豊富な経験が生きる場面に遭遇するでしょう。',
  '###userName###の今日の運勢は、これまでにない感動に出会うことができるでしょう。',
  '###userName###の今日の運勢は、新しい人と出会うことができるでしょう。',
  '###userName###の今日の運勢は、あなたの優しさが活かされる日でしょう。',
  '###userName###の今日の運勢は、仕事で心配なことが晴れるでしょう。',
  '###userName###の今日の運勢は、待ち望んでいた続報が来ることでしょう。',
];

/**
*@param {string} userName
*@return {string} 診断結果
*/
function zodiacSign(userName) {
  let sumOfCharCode = 0 ;
  for (let i = 0; i < userName.length; i++) {
    sumOfCharCode = sumOfCharCode + userName. charCodeAt(i);
  }

  const index = sumOfCharCode % answers.length;
  let result = answers[index];
  
  result = 
result.replaceAll('###userName###', userName);
  return result;
}

function test() {
  console.log ('診断結果の文章のテスト');

  console.log ('乙女座');
  console.assert(
    zodiacSign('乙女座') ===
    '乙女座の今日の運勢は、待ち望んでいた続報が来ることでしょう。',
    '診断結果の文言の特定の部分を名前に置き換える処理が正しくありません。'
  );

  console.log ('蠍座');
  console.assert(
    zodiacSign('蠍座') ===
    '蠍座の今日の運勢は、新しい人と出会うことができるでしょう。',
    '診断結果の文言の特定の部分を名前に置き換える処理が正しくありません。'
  );

  console.log ('天秤座');
  console.assert (
    zodiacSign('天秤座') ===
    '天秤座の今日の運勢は、新しい人と出会うことができるでしょう。',
    '診断結果の文言の特定の部分を名前に置き換える処理が正しくありません。'
  );

  console.log ('診断結果の文章のテスト終了');

  console.log ('同じ名前なら、同じ結果を出力することのテスト');

  console.log ('乙女座')
  console.assert(
    zodiacSign('乙女座') === zodiacSign('乙女座'),
    '入力が同じ名前なら同じ診断結果を出力する処理が正しくありません。'
  );

  console.log ('蠍座');
  console.log (zodiacSign('蠍座'));
  console.assert(
    zodiacSign('蠍座') === zodiacSign('蠍座'),
    '入力が同じ名前なら同じ診断結果を出力する処理が正しくありません。'
    );
  
  console.log ('天秤座')
  console.log (zodiacSign('天秤座'))
  console.assert(
    zodiacSign('天秤座') === zodiacSign('天秤座'),
    '入力が同じ名前なら同じ診断結果を出力する処理が正しくありません。'
  );

  console.log('同じ名前なら、同じ結果を出力することのテスト終了')
}

test();