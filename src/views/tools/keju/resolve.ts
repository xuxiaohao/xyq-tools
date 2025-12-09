import questionsHuishi from './questions/keju-huishi.json';
import pinyinMatch from 'pinyin-match';

interface IQuestion {
  type: string;
  question: string;
  answer: string;
  py: string;
  pinyin: string;
}

export enum QuestionType {
  KEJU = 'KEJU', // 乡试
}

export interface ResultItem {
  q: string;
  a: string;
  type: string;
}

const tikuLib = {
  [QuestionType.KEJU]: questionsHuishi,
};

export function resolveQ(keyword: string, type: QuestionType): ResultItem[] {
  let result: ResultItem[] = [];
  // 根据类型获取题库
  const tiku: IQuestion[] = tikuLib[type];

  const len = keyword.length;
  tiku.some((q) => {
    // ! 改为pinyinMatch方案
    const positions = pinyinMatch.match(q.question, keyword);

    if (positions) {
      result.push({
        q: highlighting(keyword, q.question, positions as number[]),
        a: q.answer,
        type: q.type,
      });
    }
    // const regexp = new RegExp(`(${keyword})`, 'gi');
    // if (regexp.test(q.question)) {
    //   regexp.lastIndex = 0; // 重置正则表达式
    //   result.push({
    //     q: q.question.replace(regexp, '<b>$1</b>'),
    //     a: q.answer,
    //     type: q.type,
    //   });
    // } else if (regexp.test(q.pinyin)) {
    // } else if (regexp.test(q.py)) {
    //   regexp.lastIndex = 0; // 重置正则表达式
    //   let indexes: number[] = [],
    //     m: any;
    //   while ((m = regexp.exec(q.py))) {
    //     indexes.push(m.index);
    //   }
    //   indexes.reverse();

    //   result.push({
    //     q: indexes.reduce((c: string, v: number) => {
    //       c = c.slice(0, v) + '<b>' + c.slice(v, v + len) + '</b>' + c.slice(v + len);
    //       return c;
    //     }, q.question),
    //     a: q.answer,
    //     type: q.type,
    //   });
    // }
  });

  return result;
}

/**
 * 高亮匹配字符串
 *
 * @param {string} keyword
 * @param {string} question
 * @param {number[]} [positions=[]]
 * @return {*}
 */
function highlighting(keyword: string, question: string, positions: number[] = []) {
  const highlight =
    positions.length === 2 ? question.slice(positions[0], positions[1] + 1) : keyword;

  return question.replace(new RegExp(highlight, 'gim'), `<b class="highlight">${highlight}</b>`);
}

const CHINESE_PUNCTUATION_REGEX =
  /[，。！？：【】“”‘’；：、《》〈〉（）〔〕［］｛｝｟｠｢｣￥＄％＾＆＊＠＃﹣～……]+/g; // 标点符号过滤

const questionsAfterHandledMap = new Map();

/**
 * 用于OCR的查询
 *
 * @export
 * @param {{ text: string; answers: any[]; data: any }} question
 * @param {QuestionType} type
 * @return {*}
 */
export function searchAnswer(
  question: { text: string; answers: any[]; data: any },
  type: QuestionType
) {
  // 解析不出题目的,直接返回null
  if (!question.text) {
    return null;
  }

  const questionsAfterHandled = (() => {
    let data = questionsAfterHandledMap.get(type);
    if (!data) {
      data = tikuLib[type].map((q) => {
        return {
          ...q,
          questionNoSign: q.question.replace(CHINESE_PUNCTUATION_REGEX, ''),
        };
      });

      questionsAfterHandledMap.set(type, data);
    }
    return data;
  })();

  // 去掉题目中的符号
  const questionText = question.text.replace(CHINESE_PUNCTUATION_REGEX, '');

  let keyword = '';
  function match(text: string, questions: any[], length) {
    // 取个字符作为关键字
    keyword = text.slice(-length);
    if (!keyword) {
      return [];
    }
    const matchQuestions = questions.filter((q) => {
      return q.questionNoSign.indexOf(keyword) > -1;
    });
    if (matchQuestions.length === 0) {
      text = text.slice(0, -length);
      if (!text && length > 5) {
        // 无法取到数据, 缩小匹配字段
        length = length - 2;
        text = questionText;
      }
      return match(text, questions, length);
    }
    return matchQuestions;
  }
  let matchQuestionList = match(questionText, questionsAfterHandled, questionText.length);

  if (matchQuestionList.length > 0) {
    // 找到了匹配项与答案
    let answer: any = null;
    matchQuestionList.some((item) => {
      answer = question.answers.find((v) => v.text === item.answer);
      if (!answer) {
        answer = question.answers.find((v) => item.answer.indexOf(v.text) > -1);
      }
      return answer;
    });
    if (answer) {
      return { keyword, rect: answer.rect };
    } else {
      // 找不到匹配的答案, 返回正确答案
      return keyword;
    }
  }

  return null;
}
