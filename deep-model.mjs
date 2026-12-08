export const approaches=[
 {id:'phenomenology',name:'現象学的フェミニズム',description:'身体を外から分類される物としてだけでなく、世界を経験して生きる身体として捉えます。社会の中で身体や他者のまなざしがどう経験されるかを問います。',connection:'ボーヴォワールの身体・状況の議論につながります。身体差を重視することと、生物学的に運命が決まると考えることは別です。',keywords:['フェミニズム 現象学','生きられた身体','身体 状況 ボーヴォワール'],url:'https://plato.stanford.edu/entries/feminist-body/'},
 {id:'existential',name:'実存主義的フェミニズム',description:'人が自由を生きようとする営みと、それを制約する具体的な状況・他者との関係を考えます。自由を個人の意志だけに還元せず、抑圧や責任を問います。',connection:'ボーヴォワールの自由・他者・状況・曖昧さの議論につながります。「女性はこういう存在」と固定するのでなく、どう生きうるかを考える入口です。',keywords:['ボーヴォワール 自由 状況','実存主義 フェミニズム','第二の性 他者'],url:'https://plato.stanford.edu/entries/beauvoir/'},
 {id:'poststructural',name:'ポスト構造主義的フェミニズム',description:'「女性」や性別の意味、主体が、言説・制度・権力の関係の中で作られる過程を問い直します。カテゴリーを固定的な出発点とせず、その成り立ちを分析します。',connection:'基本編のポスト構造主義やクィアとの接点を、方法の面から掘り下げます。言葉の作用を問うことは、身体や現実の被害を否定することとは同じではありません。',keywords:['ポスト構造主義フェミニズム','言説 権力 主体','ジェンダー 系譜学'],url:'https://plato.stanford.edu/entries/femapproach-continental/'},
 {id:'analytic',name:'分析フェミニズム',description:'概念の定義、理由づけ、反例や議論の前提を吟味して、抑圧やジェンダーを説明し、必要なら概念そのものを作り直します。政治的立場は一つに限定されません。',connection:'「筋道立てて考えるのが好き」だけで判定するのでなく、概念や論証をフェミニズムの問題にどう使うかを見ます。現象学や大陸哲学と組み合わせる研究もあります。',keywords:['分析フェミニズム','ジェンダー 概念分析','フェミニズム 認識的不正義'],url:'https://plato.stanford.edu/entries/femapproach-analytic/'}
];
export const deepThemes=[
 {id:'body',name:'身体と経験',intro:'経験する身体から、不平等をどう読むか。',questions:[
 ['lived','身体は外から分類される対象だけでなく、世界を感じ、動き、生きる仕方でもある。',{phenomenology:3}],
 ['gaze','他者に見られ、評価される経験が、自分の身体や可能性の感じ方をどう形作るかを考えたい。',{phenomenology:3,existential:1}],
 ['situation','同じ身体的特徴でも、社会や歴史の中で生きられる経験と可能性は変わりうる。',{phenomenology:3,existential:1}]]},
 {id:'freedom',name:'自由と他者',intro:'自由、状況、責任の関係を考える。',questions:[
 ['situatedfreedom','人の自由は意志だけで決まらず、経済・慣習・身体などの具体的な状況の中で考える必要がある。',{existential:3,phenomenology:1}],
 ['otherfreedom','自分が自由に生きることは、他者が自由に生きられる条件への責任とも関わる。',{existential:3}],
 ['ambiguity','人は状況に制約されながらも選び行為する存在であり、その緊張や曖昧さを消さずに倫理を考えたい。',{existential:3}]]},
 {id:'language',name:'言葉とカテゴリー',intro:'誰を、どんな枠組みで捉えているか。',questions:[
 ['madecategory','「女性」というカテゴリーを当然とせず、どの言葉・制度・権力がそれを形作ったかを問いたい。',{poststructural:3,analytic:1}],
 ['genealogy','いま自然や常識に見える性別の区分が、歴史的に成立した過程をたどりたい。',{poststructural:3}],
 ['subject','制度や言説は人を制限するだけでなく、人が自分をどんな主体として理解するかも作る。',{poststructural:3,phenomenology:1}]]},
 {id:'argument',name:'概念と論証',intro:'定義や理由を吟味して、問いを組み直す。',questions:[
 ['concept','「差別」「抑圧」「女性」などの概念が何を含み何を除くのか、定義や反例を使って検討したい。',{analytic:3,poststructural:1}],
 ['reasons','主張を支える理由と暗黙の前提を明らかにし、反論に応答しながら議論を組み立てたい。',{analytic:3}],
 ['reconstruct','既存の概念が不平等を見えにくくするなら、解放の目的に照らして概念を作り直すことも必要だ。',{analytic:3,poststructural:1}]]}
];
export function themeQuestions(ids){return deepThemes.filter(t=>ids.includes(t.id)).flatMap(t=>t.questions.map(([id,text,weights])=>({id,text,weights,theme:t.name})))}
export function deepScores(answers,ids){const qs=themeQuestions(ids);return approaches.map(a=>{const relevant=qs.filter(q=>q.weights[a.id]);const maximum=relevant.reduce((n,q)=>n+q.weights[a.id],0),score=relevant.reduce((n,q)=>n+q.weights[a.id]*(answers[q.id]==='yes'?1:answers[q.id]==='partial'?.5:0),0),evidence=relevant.filter(q=>['yes','partial'].includes(answers[q.id]));return {...a,maximum,score,index:maximum?Math.round(score/maximum*100):0,total:relevant.length,known:relevant.filter(q=>answers[q.id]&&answers[q.id]!=='unknown').length,evidence}}).filter(a=>a.maximum>0).sort((a,b)=>b.index-a.index||b.evidence.length-a.evidence.length)}
