
import React from 'react';
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "주말에 친구가 갑자기 \"놀러 갈래?\" 라고 한다면?",
    type: 'EI',
    options: [
      { label: "좋아! 당장 나가자!", value: 'E', icon: "🎉" },
      { label: "음... 미리 말해 주지...", value: 'I', icon: "🏠" }
    ]
  },
  {
    id: 2,
    text: "새로운 기술이나 도구를 처음 접했을 때 당신은?",
    type: 'SN',
    options: [
      { label: "설명서를 꼼꼼히 읽어본다", value: 'S', icon: "📋" },
      { label: "일단 이것저것 만져보며 감을 잡는다", value: 'N', icon: "🚀" }
    ]
  },
  {
    id: 3,
    text: "친구가 슬픈 일을 겪었을 때 나의 반응은?",
    type: 'TF',
    options: [
      { label: "해결 방법을 같이 고민해준다", value: 'T', icon: "💡" },
      { label: "진심으로 공감하며 위로해준다", value: 'F', icon: "💖" }
    ]
  },
  {
    id: 4,
    text: "여행 가기 전날, 나의 짐 싸기 스타일은?",
    type: 'JP',
    options: [
      { label: "리스트를 만들어 완벽하게 챙긴다", value: 'J', icon: "📅" },
      { label: "내일 아침에 대충 챙겨서 나간다", value: 'P', icon: "🎒" }
    ]
  }
];

export const MBTI_DATA: Record<string, { character: string, title: string, seed: string }> = {
  'ENFJ': { character: '따뜻한 골든 리트리버', title: '정의로운 리더', seed: 'Jack' },
  'ENFP': { character: '재기발랄한 돌고래', title: '에너지 넘치는 활동가', seed: 'Felix' },
  'ENTJ': { character: '용맹한 사자 소장님', title: '대담한 전략가', seed: 'George' },
  'ENTP': { character: '영리한 꼬마 여우', title: '뜨거운 논쟁을 즐기는 변론가', seed: 'Jasper' },
  'ESFJ': { character: '다정한 꿀벌 친구', title: '사교적인 외교관', seed: 'Molly' },
  'ESFP': { character: '흥이 많은 쿼카', title: '자유로운 영혼의 연예인', seed: 'Luna' },
  'ESTJ': { character: '꼼꼼한 개미 대장', title: '엄격한 관리자', seed: 'Oscar' },
  'ESTP': { character: '모험심 강한 토끼', title: '수완 좋은 활동가', seed: 'Zoe' },
  'INFJ': { character: '사색하는 하얀 사슴', title: '선을 추구하는 예언자', seed: 'Willow' },
  'INFP': { character: '꿈꾸는 아기 고양이', title: '열정적인 중재자', seed: 'Bella' },
  'INTJ': { character: '지혜로운 올빼미', title: '용의주도한 전략가', seed: 'Oliver' },
  'INTP': { character: '연구하는 너구리', title: '논리적인 사색가', seed: 'Leo' },
  'ISFJ': { character: '듬직한 코끼리 수호자', title: '용감한 수호자', seed: 'Sophie' },
  'ISFP': { character: '감성적인 꼬마 강아지', title: '호기심 많은 예술가', seed: 'Cooper' },
  'ISTJ': { character: '우직한 거북이 선생님', title: '청렴결백한 논리주의자', seed: 'Toby' },
  'ISTP': { character: '재주 많은 곰손이', title: '만능 재주꾼', seed: 'Max' }
};
