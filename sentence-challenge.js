/* V9: HSK1 contextual questions from V8.1 examples. */
const SentenceChallenge=(()=>{
 const overrides={国:{zh:'这是一个大国。',vi:'Đây là một nước lớn.'},问:{zh:'我想问你一件事。',vi:'Tôi muốn hỏi bạn một việc.'},他们:{zh:'他们在学习汉语。',vi:'Họ (nam hoặc nhóm hỗn hợp) đang học tiếng Hán.'}};
 function question(word){const ex=overrides[word.han]||HSK1_EXAMPLES[word.id];const at=ex.zh.indexOf(word.han);if(at<0)throw Error('Missing sentence target '+word.id);return {...ex,han:word.han,before:ex.zh.slice(0,at),after:ex.zh.slice(at+word.han.length)};}
 function options(target,unique,n){
  // Exclude obvious near-synonyms and alternate written pronouns; the Vietnamese cue fixes the intended meaning.
  const groups=[['我','我们'],['你','您'],['他','她','它'],['他们','她们','它们'],['请','请问'],['你好','您好'],['没关系','不客气'],['哪','哪儿','哪里'],['二','两']];
  const equivalent=w=>groups.some(g=>g.includes(target.han)&&g.includes(w.han));
  const safe=unique.filter(w=>!equivalent(w)&&!w.han.includes(target.han)&&!target.han.includes(w.han));
  const pos=HSK1_POS[target.id];const mixed=[...safe.filter(w=>HSK1_POS[w.id]===pos),...safe.filter(w=>HSK1_POS[w.id]!==pos)];
  return [...mixed,...unique.filter(w=>!mixed.includes(w))].slice(0,n);
 }
 function render(node,q,reveal){node.style.fontSize='';const label=document.createElement('span');label.className='sentence-instruction';label.textContent='Kéo từ điền vào chỗ trống';const line=document.createElement('span');line.className='sentence-line';line.lang='zh-CN';line.translate=false;const gap=document.createElement('span');gap.className='sentence-gap'+(reveal?' filled':'');gap.textContent=reveal?q.han:'____';line.append(q.before,gap,q.after);const meaning=document.createElement('span');meaning.className='sentence-meaning';meaning.textContent=q.vi;node.replaceChildren(label,line,meaning);}
 return {question,options,render};
})();
