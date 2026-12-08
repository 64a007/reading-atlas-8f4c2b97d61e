// Reader-facing lenses overlap; they are not an exhaustive taxonomy.
export const lenses=[
 {id:'care',name:'ケア論・ケアの倫理',description:'支え合い、依存、具体的な関係の中での責任を重視します。ケアの負担を誰が担うかも問い、女性だけの役割とは限りません。',book:'ケアや支え合いを、人間関係・倫理・社会の責任を考える中心に置いていますか？',hint:'介護や育児が登場するだけでなく、依存や関係の責任をどう論じるかに注目します。',self:['人の生き方を考えるとき、自立だけでなく、他者に支えられることを出発点にしたい。','困っている人への責任は、一律のルールだけでなく、具体的な関係や事情からも考えたい。'],near:'disability',contrast:'liberal',bridge:'依存・自立の前提を、障害やアクセスの経験からも問い直せます。',difference:'具体的な関係への責任と、個人の権利や共通のルールの、どちらを出発点にするかを比較できます。'},
 {id:'marxist',name:'マルクス主義フェミニズム／社会的再生産論',description:'資本主義・階級と、賃金労働や無償の家事・育児がどう結びつくかを問います。社会主義フェミニズムとも重なりますが同一ではありません。',book:'ジェンダーの不平等を、資本主義・階級や、生産と生活を支える労働の仕組みから説明していますか？',hint:'働く女性が登場するだけでなく、賃金・搾取・無償家事・社会的再生産の説明に注目します。',self:['性別による不平等をなくすには、雇用機会だけでなく経済の仕組み自体も問い直したい。','家事・育児などの無償労働が、賃金労働や企業の活動を支えていることを重視したい。'],near:'care',contrast:'liberal',bridge:'労働の仕組みに加えて、ケアを受ける／担う関係や責任を読めます。',difference:'既存の制度内で機会を整える改革と、経済や労働の構造を変える議論を比べられます。'},
 {id:'intersectional',name:'インターセクショナリティ',description:'性別・人種・階級・障害などの不平等が、単なる足し算ではなく絡み合うことを分析します。黒人フェミニズムに重要な源流を持つ視点です。',book:'性別・人種・階級・障害などの不平等が、絡み合って働く仕組みを分析していますか？',hint:'属性の列挙だけでなく、誰の経験が取りこぼされるか、不平等同士がどう関わるかがポイントです。女性以外の経験を含む分析にもつながります。',self:['「女性全体」でまとめると、人種・階級・障害などで異なる経験が抜け落ちることを重視したい。','差別を一つずつ別々に考えるだけでなく、複数の差別が絡む仕組みを考えたい。'],near:'black',contrast:'liberal',bridge:'この分析の重要な源流である、黒人女性たちの思想と運動をたどれます。',difference:'共通の権利を保障する議論と、その枠からこぼれる経験を問う議論を比較できます。'},
 {id:'trans',name:'トランス研究・トランスフェミニズム',description:'トランスの人々自身の経験や知識から、ジェンダーの制度・規範・抑圧と解放を考えます。トランスに言及する本すべてが、この立場ではありません。',book:'トランスの人々自身の経験・知識や解放を出発点に、ジェンダーの仕組みを論じていますか？',hint:'単なる賛否や話題としての言及とは区別します。具体的な権利や女性スペースへの立場は、別の任意項目で確認できます。',self:['性別に関する制度を考えるとき、トランスの人々自身の経験や知識を中心的な手がかりにしたい。','トランスの人々が受ける抑圧を、フェミニズムが取り組む問題として考えたい。'],near:'queer',contrast:'care',bridge:'性別規範の成り立ちと、当事者の具体的な生活経験の接点を読めます。',difference:'性別の制度から出発する議論と、支え合う関係から出発する議論を比べられます。'},
 {id:'liberal',name:'リベラル・フェミニズム',description:'法・制度や教育・雇用の機会の平等、自分の生き方を選べる条件に注目します。自己努力だけを求める立場とは限りません。',book:'権利・機会の平等や、個人が生き方を選べる条件の整備を、変革の中心に置いていますか？',hint:'法律の改正、教育・雇用の障壁の解消、選択を可能にする条件などに注目します。',self:['個人が望む生き方を選べるように、法や教育・雇用の障壁をなくすことを重視したい。','性別にかかわらず、共通の権利と公正な機会を保障する制度を重視したい。'],near:'intersectional',contrast:'marxist',bridge:'同じルールでも届きにくい人の経験を検討できます。',difference:'機会を整える改革と、資本主義や労働の構造を変える議論を比べられます。'},
 {id:'radical',name:'ラディカル・フェミニズム',description:'家父長制（男性優位の仕組み）を中心に、身体・性・暴力や親密な関係の権力を問い直します。名称からトランスへの立場を推定しません。',book:'男性優位の仕組み（家父長制）を、女性への抑圧を説明する中心に置いていますか？',hint:'家庭や性・身体・暴力をめぐる支配など。女性スペースやトランスへの立場は、この回答から推定しません。',self:['女性への抑圧を理解するには、社会に広がる男性優位の仕組みを中心的に考えたい。','家庭や親密な関係、性や身体のあり方にも、社会的な権力が働いていると考える。'],near:'marxist',contrast:'liberal',bridge:'家父長制と、階級・経済の仕組みとの関係を検討できます。',difference:'抑圧の根を家父長制に置く説明と、権利や機会の保障を軸にする説明を比べられます。'},
 {id:'queer',name:'クィア理論・性別規範の批判',description:'性別やセクシュアリティの区分、何を「普通」とするかが、言葉・制度・実践でどう作られるかを問います。ポスト構造主義とも接点があります。',book:'性別や性の「普通」を作る区分・言葉・規範そのものを問い直していますか？',hint:'男女の待遇の違いだけでなく、男女や正常／異常という分け方がどう作られるかを読む視点です。',self:['性別や性のあり方について、「普通」とされる区分自体がどう作られたかを問い直したい。','既存の男女の枠に平等に参加することに加え、その枠や規範を変えることも重視したい。'],near:'trans',contrast:'liberal',bridge:'規範の分析を、トランスの人々の具体的な経験や制度とつなげて読めます。',difference:'既存の区分の中で権利を求める方法と、区分そのものを問い直す方法を比較できます。'},
 {id:'black',name:'黒人フェミニズム',description:'黒人女性たちの経験・思想・運動から、人種差別・性差別・階級支配などを考えます。著者や回答者の属性からこの立場と判断しません。',book:'黒人女性たちの経験・思想・運動を、理論や議論の重要な出発点にしていますか？',hint:'人種の話題があるだけでなく、黒人女性の声と知識の位置づけに注目します。',self:['フェミニズムを学ぶとき、黒人女性たちが築いてきた思想と運動を重要な出発点として学びたい。','人種差別と性差別を別々に扱う議論からこぼれる、黒人女性たちの経験を重視したい。'],near:'intersectional',contrast:'liberal',bridge:'黒人女性の経験から、不平等の絡み合いを分析する視点につながります。',difference:'共通の権利を語るとき、誰の経験が基準にされているかを比較できます。'},
 {id:'decolonial',name:'ポストコロニアル／脱植民地の視点',description:'植民地主義や帝国主義の歴史、国境・移民・知の権力を問い、西洋中心の女性像を見直します。それぞれの潮流には違いがあります。',book:'植民地主義・帝国主義や西洋中心の知の枠組みを、ジェンダーの不平等と結びつけて問いますか？',hint:'国境・移民・支配の歴史や、西洋の女性の経験を普遍化する問題など。',self:['ジェンダーを考えるとき、植民地主義や帝国主義の歴史を切り離さずに考えたい。','ある地域の女性の経験を、すべての人に共通する基準にしてよいのか問い直したい。'],near:'black',contrast:'liberal',bridge:'人種支配と知の権力を、異なる地域・歴史の文脈を保ちながら比較できます。',difference:'普遍的な権利を求める枠組みと、その枠組みが作られた歴史を問う議論を比べられます。'},
 {id:'disability',name:'障害とフェミニズム',description:'標準的な身体や自立・生産性を当然とする制度を問い、障害とジェンダー、身体、アクセスやケアの関係を考えます。',book:'障害や身体の多様性から、自立・生産性・標準的な身体という前提を問い直していますか？',hint:'障害のある人の経験やアクセスを中心に、ジェンダーやケアと結びつける議論です。',self:['自立や生産性を人の価値の基準にする社会の前提を、問い直したい。','ジェンダーの平等を考えるとき、障害のある人の経験やアクセスを中心的に考えたい。'],near:'care',contrast:'liberal',bridge:'依存・支援とケアの社会的な責任をつなげて読めます。',difference:'同じ機会を用意することと、身体やアクセスをめぐる制度の前提を変えることを比較できます。'}
];
lenses.push(
 {id:'socialist',name:'社会主義フェミニズム',description:'資本主義と家父長制を結びつけて捉え、労働・家族・性の支配をともに変えようとする潮流です。マルクス主義フェミニズムと歴史的に重なりますが同一ではありません。',near:'marxist',contrast:'liberal',bridge:'経済や階級の構造を問う共通点と、家父長制・家族・性の支配の位置づけを比較できます。',difference:'制度内での機会の改革と、経済・家族・ジェンダー秩序をあわせて変える議論を比べられます。'},
 {id:'cultural',name:'カルチュラル・フェミニズム',description:'女性たちの経験や文化、歴史的に低く評価されてきた価値を肯定し、連帯や変革の基盤にしようとする潮流です。生物学的本質主義と必ず一致するわけではありません。',near:'care',contrast:'poststructural',bridge:'歴史的に女性と結びつけられたケアを評価する議論と、その役割を固定せず関係や責任を問う議論を比べられます。',difference:'女性の共通性を連帯の基盤にする考え方と、「女性」というカテゴリーの作られ方を問う考え方を比較できます。'},
 {id:'poststructural',name:'ポスト構造主義フェミニズム',description:'言説・権力・知識が「女性」や性別の意味、主体をどう作るかを問い、固定的・普遍的なカテゴリーを問い直す潮流です。クィア理論と接点がありますが同一ではありません。',near:'queer',contrast:'cultural',bridge:'言説や権力の分析が、性別・セクシュアリティの規範の批判へどうつながるかを読めます。',difference:'カテゴリーの作られ方を問う立場と、女性の経験や文化の共通性を肯定する立場を比べられます。'},
 {id:'eco',name:'エコフェミニズム',description:'女性への支配と自然・環境への支配の結びつきを問う、多様な思想の潮流です。女性を自然に近い存在と固定する立場に限りません。',near:'decolonial',contrast:'liberal',bridge:'自然・資源の支配を、植民地主義や地域ごとの経験と結びつけて検討できます。',difference:'個人の権利・機会の保障と、人間／自然の関係や支配の仕組みを変える議論を比べられます。'}
);
// One claim can support several traditions. Weights are an explicit editorial
// rubric, not empirical probabilities. Missing evidence never raises a score.
export const claimBank=[
 ['rights','性別や性のあり方にかかわらず、個人の自由・平等な権利・自己決定を保障すべきだ。','「誰もが同じ権利を持つ」という理由や、各人が選ぶ自由を重視する説明です。',{liberal:3,trans:1}],
 ['reform','差別を減らすには、法の改正や教育・雇用の障壁の解消を通じて、公正な機会を整えることが重要だ。','不平等の解決策として、権利・制度・機会の改革を重視するかを考えます。',{liberal:3,care:1}],
 ['capital','性別による抑圧は、資本主義や階級、労働と富の分配の仕組みを変えなければ十分に解消できない。','単に働く人に関心があるかではなく、経済の構造を原因や解決策に置く主張です。',{marxist:3,socialist:2,radical:1}],
 ['patriarchy','女性への抑圧を理解するには、社会や親密な関係を貫く男性優位の仕組み（家父長制）を中心に考える必要がある。','個人の偏見だけでなく、性や身体・家庭にも及ぶ支配の構造を重視する説明です。',{radical:3,marxist:1,socialist:2}],
 ['relation','人は互いに支えられて生きる存在であり、倫理や社会の責任はケアと具体的な関係から考えるべきだ。','介護の話題の有無より、依存・関係・責任を考え方の出発点にするかがポイントです。',{care:3,disability:1}],
 ['interlocking','性差別・人種差別・階級や障害による不平等は絡み合うため、一つずつ切り離す説明では捉えきれない。','複数の属性への関心ではなく、抑圧が絡み合って働くという説明への回答です。',{intersectional:3,black:1,trans:1}],
 ['transknowledge','トランスの人々自身の経験や知識を出発点に、性差別やジェンダーによる抑圧と解放を考えるべきだ。','尊厳への賛成だけでなく、誰の経験から理論を組み立てるかを聞いています。',{trans:3,intersectional:1,queer:1}],
 ['categories','男女や「普通の性」の区分・規範そのものが、言葉・制度・繰り返される実践でどう作られるかを問い直すべきだ。','既存の区分の中で待遇を平等にすることに加え、区分自体を問い直す主張です。',{queer:3,poststructural:2,trans:1}],
 ['blackthought','黒人女性たちが築いてきた経験・知識・運動から、人種差別と性差別、階級支配を結びつけて理論を組み立てるべきだ。','著者や回答者の属性ではなく、黒人女性たちの思想を理論の出発点とする主張です。',{black:3,intersectional:1,decolonial:1}],
 ['colonial','ジェンダーの不平等は、植民地主義・帝国主義の歴史や、西洋中心の知の権力を問い直して考える必要がある。','地域の話題があるだけでなく、支配の歴史や知識の枠組みを説明に置くかを考えます。',{decolonial:3,black:1,intersectional:1}],
 ['bodies','平等を実現するには、「標準的な身体」や自立・生産性を前提にする社会を、障害のある人の経験から変える必要がある。','同じ機会を用意するだけでなく、身体やアクセスをめぐる制度の前提を問う主張です。',{disability:3,care:1}],
 ['reproduction','家事・育児・介護など生活を再び成り立たせる労働が、経済を支えていることを踏まえて、その負担と責任を社会で変えるべきだ。','無償労働と経済の構造、ケアの社会的責任の両方につながる主張です。',{marxist:2,socialist:2,care:2,disability:1}],
 ['sexrights','セックスワークに携わる人の自己決定、労働上の権利、安全、差別からの保護を保障し、当事者の声を政策に反映すべきだ。','働く人の権利保障という主張です。性的搾取への批判とも両立しえます。著者が性の売買自体をどう評価するかは、次の設問と分けて考えます。',{liberal:2,intersectional:1}],
 ['sexstructure','性が売買される制度そのものを、男性支配や経済的格差による性的搾取を再生産する構造として変える必要がある。','個別の被害の防止に加えて、制度自体を支配・搾取の構造として捉える主張です。働く人の権利保障を否定することとは同じではありません。',{radical:3,marxist:2}],
 ['dualstructure','資本主義だけ、または家父長制だけでは抑圧を説明しきれず、両者が結びつく家族・労働・性の仕組みを変える必要がある。','家父長制と経済をともに扱う理由を聞きます。社会主義フェミニズムとマルクス主義フェミニズムの重なりと違いを考える材料です。',{socialist:3,marxist:1,radical:1}],
 ['womenculture','歴史的に低く評価されてきた女性たちの経験・文化や共通する価値を肯定し、女性の連帯の基盤にしたい。','女性の経験や価値の共通性を重視するかを聞きます。女性全員が同じである、性格が生物学的に固定される、とまでは意味しません。',{cultural:3,care:1,radical:1}],
 ['discourse','「女性」というカテゴリーや性別の主体自体が、言説・制度・権力の関係からどう作られるかを問う必要がある。','誰を女性に含めるかの賛否だけでなく、固定的なカテゴリーを前提にする理論そのものを問う主張です。',{poststructural:3,queer:2}],
 ['nature','女性への支配と自然・環境への支配には結びつきがあり、人間が自然を支配する考え方も変えるべきだ。','環境への関心だけでなく、自然の支配とジェンダーの支配を結びつける理論を問います。',{eco:3}],
 ['ecology','資源の収奪や環境破壊が生む負担を、ジェンダー・植民地主義・暮らしを支える労働との関係から変える必要がある。','環境と社会の支配構造を結びつける主張です。女性と自然が本質的に同じだとは前提にしません。',{eco:3,decolonial:1,socialist:1}],
 ['embodied','性別に関わる身体や生殖の違いが経験や不平等に与える影響を、理論の重要な出発点として扱いたい。','身体的な差の重視と、社会的な意味づけの重視は両立します。この回答からトランスの権利や、生物学的な性格の固定を推定しません。',{radical:2,cultural:1,disability:1}],
 ['leadership','女性が昇進・交渉・リーダーシップに積極的に参加し、意思決定の場で力を持つことを、変革の重要な手段とする。','職場での参加と指導的地位へのアクセスを重視する主張です。個人の努力だけで構造的な障壁が解消するとまでは意味しません。',{leanin:3,liberal:1}],
 ['career','既存の職場でのキャリア形成や交渉力、相互支援のネットワークを高め、女性が望む仕事や役割を実現できるようにしたい。','リーンイン型の実践との近さを問います。リベラル・フェミニズム全体や新自由主義全体と同一には扱いません。',{leanin:3,liberal:1}],
 ['transrights','トランス女性の尊厳を守る理由として、誰もが対等な権利を持ち、生き方を自己決定できることを重視する。','平等な権利という理由を聞きます。尊厳を重視する人すべてを一つの学派にまとめません。',{liberal:2,trans:1}],
 ['norms','性的マイノリティの解放には、既存の「普通」の枠に入れることだけでなく、その枠自体を変えることが重要だ。','性の規範や区分をどのように扱うかを考える質問です。',{queer:3}],
 ['transliberation','トランスの人々への抑圧と女性への性差別を、ジェンダーからの解放という課題の中で結びつけて考えたい。','単に同じ話題を扱うのでなく、解放の課題を結びつける考え方です。',{trans:3,intersectional:1,radical:1}],
 ['situated','黒人女性の声が周辺化されてきた歴史を踏まえ、その人々の語りや知識を理論の中心に置きたい。','声を聞くことに加えて、誰が理論や知識の主体になるかを問う立場です。',{black:3,intersectional:1,decolonial:1}],
 ['universal','西洋の女性の経験や理論を普遍的な基準にせず、植民地支配の歴史や地域ごとの知識から見直したい。','共通の経験を前提にする知識の作られ方を問い直す考え方です。',{decolonial:3}],
 ['context','責任や正しさを考える際、共通の原則だけでなく、具体的な関係・依存・相手の事情も重視したい。','原則を否定する必要はなく、関係の中での責任を判断にどう取り込むかを聞きます。',{care:3}],
 ['domestic','家事やケアの負担の偏りは、個々の家庭の交渉だけでなく、資本主義が生活を支える労働に依存する仕組みとして変えたい。','個人の選択より、労働や経済の構造を変える理由を重視する主張です。',{marxist:3,care:1}],
 ['ability','人の価値を自立や生産性で測る前提を、障害とジェンダーの経験を通して問い直したい。','障害への配慮の有無だけでなく、社会が評価の基準にするものを問います。',{disability:3,intersectional:1}]
];
lenses.push({id:'leanin',name:'リーンイン型フェミニズム',description:'職場での参加・交渉・リーダーシップや相互支援を通じ、女性が意思決定の場や望むキャリアにアクセスすることを重視する実践的な潮流です。リベラル全体や新自由主義と同一ではありません。',near:'liberal',contrast:'socialist',bridge:'個人の選択と公正な機会を保障する立場との接点を検討できます。',difference:'既存の職場でのキャリア形成を重視する方法と、経済・家族・労働の構造を変える方法を比べられます。'});
export const bookQuestions=claimBank.slice(0,22).map(([id,claim,hint,weights])=>({id,text:`この本は、次のように主張していますか？「${claim}」`,claim,hint,weights}));
export const selfQuestions=claimBank.map(([id,text,hint,weights])=>({id,text,hint,weights}));
export const bookChoices=[['yes','中心的な主張として読める'],['partial','一部にその主張がある'],['no','読んだ範囲では、その主張とは異なる'],['absent','読んだ範囲に言及がない'],['unknown','わからない・まだ読んでいない']];
export const selfChoices=[['yes','そう考える'],['partial','どちらかといえばそう考える'],['no','そうは考えない'],['unknown','まだ考え中・わからない']];
export const topics=[['space','女性スペースの安全・プライバシー','女性スペースの安全・プライバシーや、具体的な利用条件・運用を検討している','安全・プライバシーを守るための具体的な制度設計を重視したい。','トイレ・更衣室・シェルター・スポーツなど、対象と条件を区別してください。これだけで包摂・排除とは判定しません。'],['rights','トランスの人々の尊厳・権利','トランスの人々の尊厳や、差別されず社会参加する権利を支持している','トランスの人々の尊厳と、差別されず社会参加する権利を重視したい。','どの権利や場面についてか、本文や自分の考えの中で区別してください。'],['exclusion','属性を理由とする一律の排除・権利制限','トランスであること自体を理由に、特定の集団を一律に排除したり権利を制限したりする主張がある','トランスであること自体を理由に、特定の集団を一律に排除したり権利を制限したりするべきだと考える。','誰を、どの場所・権利から、どんな条件で除く主張なのかを確認します。個別の安全配慮だけから自動判定しません。']];
export const topicChoices=[['yes','明示されている'],['partial','そう読める箇所がある'],['mixed','箇所や条件によって異なる'],['no','明示的に否定している'],['absent','読んだ範囲に言及がない'],['unknown','わからない・未確認']];
export function classify(answers,mode='book'){
 const questions=mode==='self'?selfQuestions:bookQuestions;
 return lenses.map(l=>{const indices=questions.flatMap((q,i)=>q.weights[l.id]?[i]:[]),values=indices.map(i=>answers[i]||'unknown');
  const maximum=indices.reduce((n,i)=>n+questions[i].weights[l.id],0);
  const score=indices.reduce((n,i)=>n+questions[i].weights[l.id]*(answers[i]==='yes'?1:answers[i]==='partial'?.5:0),0);
  const evidence=indices.filter(i=>['yes','partial'].includes(answers[i]));
  const known=values.filter(v=>v!=='unknown').length;
  return {...l,indices,values,score,maximum,total:indices.length,ratio:maximum?score/maximum:0,known,evidence,evidenceCount:evidence.length,index:Math.round(maximum?score/maximum*100:0)};
 }).sort((a,b)=>b.ratio-a.ratio||b.evidenceCount-a.evidenceCount);
}
export function suggestions(rows){return rows.filter(r=>r.score>0).slice(0,3)}
export const schoolInfo={
 liberal:{name:'リベラル・フェミニズム',summary:'個人の自由と平等な権利を出発点に、法・制度や機会の改革を通じて、自分の生き方を選べる条件を整えようとする立場です。',keywords:['リベラル・フェミニズム','女性の権利 自己決定','機会の平等 フェミニズム']},
 radical:{name:'ラディカル・フェミニズム',summary:'女性への抑圧の根を家父長制に見いだし、性・身体・暴力・家庭や親密な関係まで含めて、男性優位の構造を変えようとする立場です。',keywords:['ラディカル・フェミニズム','家父長制','個人的なことは政治的なこと']},
 marxist:{name:'マルクス主義フェミニズム',summary:'性別による抑圧を、資本主義・階級と、賃金労働や無償労働の構造から捉える立場です。社会的再生産論や社会主義フェミニズムとの接点もありますが、それぞれに違いがあります。',keywords:['マルクス主義フェミニズム','社会的再生産論','社会主義フェミニズム']},
 care:{name:'ケア・フェミニズム／ケアの倫理',summary:'人を支え合い依存し合う存在と捉え、具体的な関係の中での責任と、ケアの社会的な分担を重視する潮流です。単一の学派というより、フェミニズムにも広がる倫理・政治の立場です。',keywords:['ケアの倫理','ケア フェミニズム','ケア 民主主義']},
 trans:{name:'トランスフェミニズム',summary:'トランスの人々自身の経験や解放の課題から、性差別とジェンダーによる抑圧を捉え直す潮流です。トランスの尊厳を重視する理由は、権利や規範など複数の立場と重なりえます。',keywords:['トランスフェミニズム','トランス研究 フェミニズム','ジェンダー 解放']},
 queer:{name:'クィア理論',summary:'男女や正常／異常のような性の区分や規範が、言葉・制度・実践の中でどう作られるかを問い直す理論です。フェミニズムと重なりますが、それだけに限定されません。',keywords:['クィア理論','ジェンダー 規範','ポスト構造主義 フェミニズム']},
 intersectional:{name:'インターセクショナル・フェミニズム',summary:'性別・人種・階級・障害などの抑圧が絡み合う仕組みから、不平等と解放を考える潮流です。黒人フェミニズムに重要な源流があり、女性以外の経験も分析できます。',keywords:['インターセクショナリティ','インターセクショナル・フェミニズム','交差性']},
 black:{name:'黒人フェミニズム',summary:'黒人女性たちの経験・知識・運動を理論の出発点に、人種差別・性差別・階級支配などの結びつきを問う思想的伝統です。著者や回答者の人種を判定するものではありません。',keywords:['黒人フェミニズム','ブラック・フェミニズム','黒人女性 思想']},
 decolonial:{name:'ポストコロニアル／脱植民地フェミニズム',summary:'植民地主義・帝国主義や西洋中心の知識がジェンダーとどう関わるかを問う潮流です。ポストコロニアルと脱植民地は同一ではなく、結果では関連する候補としてまとめています。',keywords:['ポストコロニアル・フェミニズム','脱植民地フェミニズム','植民地主義 ジェンダー']},
 disability:{name:'障害フェミニズム',summary:'障害とジェンダーの経験から、標準的な身体、自立、生産性を前提とする制度や価値観を問い直す研究・運動の潮流です。',keywords:['障害フェミニズム','フェミニスト障害学','障害 ジェンダー']}
};
for(const id of ['socialist','cultural','poststructural','eco']){const l=lenses.find(x=>x.id===id);schoolInfo[id]={name:l.name,summary:l.description,keywords:({socialist:['社会主義フェミニズム','資本主義 家父長制','再生産労働'],cultural:['カルチュラル・フェミニズム','女性文化 フェミニズム','差異のフェミニズム'],poststructural:['ポスト構造主義フェミニズム','言説 権力 ジェンダー','女性 カテゴリー 脱構築'],eco:['エコフェミニズム','環境 ジェンダー','自然 支配 フェミニズム']})[id]}}
schoolInfo.leanin={name:'リーンイン型フェミニズム',summary:lenses.find(l=>l.id==='leanin').description,keywords:['リーン・イン','女性 リーダーシップ','キャリア ジェンダー']};
// These pairs describe emphases, not mutually exclusive ends of a personality scale.
export const dimensions=[
 {name:'問題の出発点',sides:[['個人の権利・選択',['rights','reform','sexrights','transrights']],['社会構造・権力',['capital','patriarchy','interlocking','dualstructure']]]},
 {name:'性差の捉え方',sides:[['身体・生殖の違い',['embodied']],['社会的構築・規範',['categories','discourse']]]},
 {name:'経済と変革の方法',sides:[['制度の改革・機会の保障',['reform']],['資本主義の構造への批判',['capital','dualstructure','domestic']]]},
 {name:'「女性」というカテゴリー',sides:[['女性の共通性・連帯',['womenculture','patriarchy']],['カテゴリーの問い直し',['categories','discourse']]]},
 {name:'女性の経験の捉え方',sides:[['共通の経験・価値',['womenculture']],['多様で交差する経験',['interlocking','blackthought','colonial','bodies']]]}
];
export function dimensionScores(answers,mode='book'){const qs=mode==='self'?selfQuestions:bookQuestions;return dimensions.map(d=>({...d,sides:d.sides.map(([name,ids])=>{const indices=qs.flatMap((q,i)=>ids.includes(q.id)?[i]:[]);return {name,known:indices.filter(i=>answers[i]&&answers[i]!=='unknown').length,total:indices.length,ratio:indices.length?indices.reduce((n,i)=>n+(answers[i]==='yes'?1:answers[i]==='partial'?.5:0),0)/indices.length:0}})}))}
export const sources=[['Feminist Political Philosophy','https://plato.stanford.edu/entries/feminism-political/'],['Feminist Ethics（ケアを含む）','https://plato.stanford.edu/entries/feminism-ethics/'],['Class and Work','https://plato.stanford.edu/entries/feminism-class/'],['Trans Philosophy','https://plato.stanford.edu/entries/trans/'],['Feminist Perspectives on Trans Issues','https://plato.stanford.edu/entries/feminism-trans/'],['Feminist Perspectives on Disability','https://plato.stanford.edu/entries/feminism-disability/']];
sources.push(['Liberal Feminism','https://plato.stanford.edu/entries/feminism-liberal/'],['Feminist Perspectives on Sex Markets','https://plato.stanford.edu/entries/feminist-sex-markets/'],['Feminist Environmental Philosophy','https://plato.stanford.edu/entries/feminism-environmental/']);
sources.push(['Lean In（公式）','https://leanin.org/about/'],['The Rise of Neoliberal Feminism（研究）','https://academic.oup.com/book/12386'],['Analytic Feminism','https://plato.stanford.edu/entries/femapproach-analytic/'],['Simone de Beauvoir','https://plato.stanford.edu/entries/beauvoir/']);
