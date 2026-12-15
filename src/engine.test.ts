import {describe,it,expect} from 'vitest';
import {answer,dueQuestions,initialState,keyOf,mastery} from './engine';

describe('learning engine',()=>{
  it('creates all 300 equations across tables 1–30',()=>{const s=initialState();expect(Object.keys(s.equations)).toHaveLength(300);expect(s.equations[keyOf(30,10)].correct).toBe(300);});
  it('schedules missed answers sooner and keeps them due for revision',()=>{const now=1_000_000;const s=answer(initialState(),7,8,false,now,1);const e=s.equations[keyOf(7,8)];expect(e.wrongCount).toBe(1);expect(e.dueAt).toBe(now+5*60_000);expect(dueQuestions(s,now+5*60_000)).toContainEqual(e);});
  it('does not grant mastery from a single session',()=>{let s=initialState();s=answer(s,4,6,true,1000,1);s=answer(s,4,6,true,2000,1);expect(mastery(s.equations[keyOf(4,6)])).toBe(0);s=answer(s,4,6,true,3000,2);expect(mastery(s.equations[keyOf(4,6)])).toBeGreaterThan(0);});
  it('tracks equation attempts separately and adjusts the review interval',()=>{let s=initialState();s=answer(s,9,9,true,1000,1);const first=s.equations[keyOf(9,9)];s=answer(s,9,9,true,2000,2);expect(s.equations[keyOf(9,9)].attempts).toBe(2);expect(s.equations[keyOf(9,9)].interval).toBeGreaterThan(first.interval);});
});
