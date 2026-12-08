// Local lexical retrieval only. No stance inference and no network/model calls.
const terms={rights:['権利','自己決定','自由','尊厳'],reform:['制度','法改正','法律','雇用','教育','機会'],capital:['資本主義','経済','階級','貧困','格差','搾取'],patriarchy:['家父長制','男性支配','男性優位','性暴力'],relation:['ケア','支え合い','依存','関係性'],interlocking:['交差','絡み合','重な','人種','障害','階級'],transknowledge:['トランス','当事者','経験','解放'],categories:['カテゴリー','規範','普通','性別','区分'],blackthought:['黒人','ブラック','人種差別'],colonial:['植民','帝国','西洋','国境','移民'],bodies:['障害','身体','生産性','アクセス','自立'],reproduction:['家事','育児','介護','無償','再生産','ケア'],sexrights:['セックスワーク','セックスワーカー','売春','労働権','権利保障'],sexstructure:['性的搾取','売春','性の売買','男性支配','経済的格差'],dualstructure:['資本主義','家父長制','経済','家族'],womenculture:['女性文化','共通','女性の経験','連帯'],discourse:['言説','権力','主体','カテゴリー','構築'],nature:['自然','環境','支配'],ecology:['資源','環境破壊','収奪','環境'],embodied:['身体','生殖','出産','性差'],transrights:['トランス','尊厳','自己決定','権利'],norms:['規範','枠','普通','性的マイノリティ'],transliberation:['トランス','解放','性差別'],situated:['黒人','知識','声','周辺'],universal:['西洋','普遍','植民','地域'],context:['責任','依存','関係','事情'],domestic:['家事','資本主義','ケア','家庭'],ability:['障害','生産性','自立','価値']};
const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
export function findRelatedQuestions(text,questions,limit=6){const n=normalize(text);if(!n)return [];return questions.map((q,index)=>{const matched=(terms[q.id]||[]).filter(t=>n.includes(normalize(t)));return {index,id:q.id,matched,score:matched.reduce((s,t)=>s+t.length,0)}}).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,limit)}
export function applyConfirmedReplies(state,questions,{text,source='self',mode,updates}){
 if(!text.trim()||text.length>2000)throw Error('補足文を1〜2000文字で入力してください。');
 if(mode==='book'&&source!=='author')throw Error('本の判定に使うのは著者自身の主張です。引用や自分の感想は、根拠メモとして別に記録してください。');
 const allowed=new Set(mode==='book'?['yes','partial','no','absent','unknown']:['yes','partial','no','unknown']);
 if(!updates.length)throw Error('反映する設問への回答を一つ以上選んでください。');
 const seen=new Set();for(const u of updates){if(!Number.isInteger(u.index)||!questions[u.index]||seen.has(u.index)||!allowed.has(u.value))throw Error('回答の形式を確認してください。');seen.add(u.index)}
 state.freeConfirmed||={};for(const u of updates){state.answers[u.index]=u.value;state.freeConfirmed[u.index]={text,source,value:u.value}}state.replyDraft=text;
 return updates.length;
}
