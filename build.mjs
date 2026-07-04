// 酵素 学習用LP ビルドスクリプト
// ワークフロー出力(JSON)を読み、構造欠落の補完・レビュー修正を適用し、単一HTMLを生成する。
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'C:/Users/kirak/Downloads/アマテラ/enzyme-education-lp';
const SRC = 'C:/Users/kirak/AppData/Local/Temp/claude/C--Users-kirak-Downloads-----/87e2eb80-2cd4-4bb0-8c65-e27e716bb786/tasks/wz2mn6lry.output';

const raw = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const data = raw.result.sections;
const review = raw.result.review;
const byKey = {};
for (const s of data) byKey[s.key] = s;

// 置換ヘルパ（見つからなければ警告）
function fix(key, field, from, to) {
  const s = byKey[key];
  if (!s || typeof s[field] !== 'string') { console.warn('MISS field', key, field); return; }
  if (!s[field].includes(from)) { console.warn('MISS replace', key, field, from.slice(0, 30)); return; }
  s[field] = s[field].replace(from, to);
}

// ================= 構造欠落の補完 =================

// (A) ez-cofactor: professional_html が "-"（空）だったので執筆
byKey['ez-cofactor'].professional_html = `<p><strong>補因子の種類</strong>：多くの酵素は単独では不活性なアポ酵素であり、補因子と結合してホロ酵素となって触媒活性を獲得する。補因子は(1)金属イオン（Zn²⁺・Fe²⁺/³⁺・Mg²⁺・Mn²⁺・Cu²⁺・Se 等）と、(2)有機分子である補酵素（coenzyme）に大別され、後者の多くは水溶性ビタミンB群に由来する（出典: NCBI Bookshelf / StatPearls: Biochemistry, Proteins Enzymes）。</p><ul><li><strong>ビタミン由来の補酵素</strong>：ナイアシン(B3)→NAD⁺/NADP⁺（400以上の酸化還元酵素が要求）、リボフラビン(B2)→FAD/FMN、チアミン(B1)→TPP、パントテン酸(B5)→補酵素A、ピリドキシン(B6)→PLP（100以上のアミノ酸代謝酵素の補酵素）、ビオチン(B7)、葉酸(B9)・コバラミン(B12)（出典: Linus Pauling Institute, Niacin／StatPearls, Vitamin B6）。ヒトはこれらを内因的に十分合成できず食事に依存するため、ビタミン欠乏は補酵素合成障害を介して代謝を乱しうる。</li><li><strong>金属酵素（metalloenzyme）</strong>：全酵素の約3分の1が金属を要求すると見積もられ、亜鉛は300以上の酵素の構造的・触媒的成分、鉄・銅は酸化還元酵素、マグネシウムはキナーゼのATP-Mg複合体、セレンはグルタチオンペルオキシダーゼ等の活性中心を担う（出典: StatPearls, Biochemistry, Nutrients／PMC7264356）。</li></ul><p>したがって「酵素を働かせる」ために本質的なのは酵素タンパク質そのものを摂ることではなく、補酵素・補因子の材料となるビタミン・ミネラルを含む多様な食事である。一方、経口摂取した酵素（タンパク質）は胃酸（pH約1〜2）で変性し消化酵素でアミノ酸まで分解されるため、食品の酵素がそのまま体内酵素として働くという主張は確立した生化学では裏づけられていない（出典: NCBI Bookshelf / StatPearls: Biochemistry, Proteins Enzymes）。各ビタミン・ミネラルの必要量や過不足は、それぞれの摂取基準（例: 日本人の食事摂取基準）を参照されたい。</p>`;

// (B) ez-digest: professional_html が "同上" だったので執筆
byKey['ez-digest'].professional_html = `<p><strong>三大栄養素の管腔内消化</strong>：消化酵素は加水分解酵素（EC 3）で、唾液腺・胃・膵・小腸上皮から分泌され、高分子栄養素を吸収可能な単位へ分解する（出典: NCBI Bookshelf / StatPearls: Physiology, Digestion）。</p><ul><li><strong>糖質</strong>：唾液α-アミラーゼ（至適pH約6.7〜7.0）が澱粉の内部α-1,4結合を切断し、膵アミラーゼが管腔内で継続、小腸刷子縁のマルターゼ・スクラーゼ・ラクターゼが二糖を単糖（グルコース・ガラクトース・フルクトース）へ分解して吸収される（出典: StatPearls: Physiology, Digestion / Nutrient Absorption）。</li><li><strong>タンパク質</strong>：胃のペプシン（ペプシノーゲンが胃酸pH約1.5〜2で自己触媒的に活性化、至適pH約2）がポリペプチドへ、続いて膵トリプシン・キモトリプシン・カルボキシペプチダーゼと刷子縁ペプチダーゼがオリゴペプチド・アミノ酸へ分解する。膵プロテアーゼは不活性なチモーゲン（トリプシノーゲン等）として分泌され、腸のエンテロキナーゼがトリプシンを生成、トリプシンが他のチモーゲンを活性化する（自己消化の防御機構）（出典: StatPearls: Physiology, Pepsin / Digestion）。</li><li><strong>脂質</strong>：胆汁酸が脂肪を乳化し、膵リパーゼ（コリパーゼ共存下）がトリグリセリドをモノグリセリド＋遊離脂肪酸へ分解、ミセルとして吸収される（出典: MSDマニュアル 家庭版: 膵臓）。</li></ul><p><strong>臨床・注意</strong>：原発性ラクターゼ欠損（成人型）は世界人口の約65%にみられ、未消化乳糖の大腸発酵により膨満・下痢・腹痛を生じる（出典: StatPearls: Lactose Intolerance）。膵外分泌不全ではこれら管腔内酵素が不足し消化吸収障害を来す。なお経口摂取した酵素タンパク質自体も消化の対象であり、腸溶製剤で保護された医療用消化酵素（PERT）が管腔内で作用する例を除き、食品の酵素が全身の代謝酵素を増やすという主張は確立した科学ではない（level=未確定）。</p>`;

// (C) ez-class: layperson_html がプレースホルダだったので執筆
byKey['ez-class'].layperson_html = `<p>体の中には数千種類もの酵素があります。数がとても多いので、酵素は「<strong>何をする酵素か（どんな反応を助けるか）</strong>」によってグループ分けされています。国際的なルールでは大きく<strong>7つのグループ</strong>に分けられ、それぞれに番号（EC番号）が付けられています。</p><ul><li><strong>酸化還元酵素</strong>…物質に電子をやりとりさせる（エネルギーづくりなど）</li><li><strong>転移酵素</strong>…分子の一部（部品）を別の分子へ移し替える</li><li><strong>加水分解酵素</strong>…水を使って大きな分子を切り分ける（消化酵素の多くはこれ）</li><li><strong>リアーゼ・異性化酵素・合成酵素</strong>…結合を作ったり切ったり、形を組み替えたりする</li><li><strong>トランスロカーゼ</strong>…物質を細胞の膜の内外へ運ぶ（2018年に追加された新しいグループ）</li></ul><p>名前にも共通のルールがあり、多くの酵素は語尾が<strong>「〜アーゼ（-ase）」</strong>で終わります（アミラーゼ、リパーゼ、ラクターゼなど）。「相手の名前＋アーゼ」で何に働くかがわかる、という名づけ方です。トリプシンやペプシンのように昔ながらの名前（〜シン）が残っているものもあります。</p><p>ちなみに健康診断で見かける「AST・ALT・LDH」なども酵素の名前です。これらは臓器の細胞がこわれると血液に漏れ出すため、<strong>体の状態を知る手がかり</strong>として測られています（数値が高い＝健康、という意味ではありません）。</p>`;

// ================= レビュー修正 =================

// HIGH: ez-medical L-アスパラギナーゼ寛解率の根拠区分（提供資料内値→公式値/文献値）
fix('ez-medical', 'professional_html', 'L-アスパラギナーゼ併用ALL完全寛解：約90%（提供資料内値／出典: Frontiers in Pediatrics）', 'L-アスパラギナーゼ併用ALL完全寛解：約90%（公式値・文献値／出典: Frontiers in Pediatrics, Current Use of Asparaginase in ALL）');
byKey['ez-medical'].key_numbers = byKey['ez-medical'].key_numbers.map(k =>
  k.label.includes('L-アスパラギナーゼ') ? { ...k, basis: '公式値（文献値・Frontiers in Pediatrics）' } : k
);

// HIGH: ez-deficiency 低品質出典 gaiki.net を査読ソースへ差し替え
fix('ez-deficiency', 'professional_html', '<strong>未確定／仮説</strong>として確立生化学と区別すべきである（出典: gaiki.net 一般向け解説, level=仮説）。', '<strong>未確定／仮説</strong>として確立生化学と区別すべきである（経口摂取した酵素はペプチド・アミノ酸へ消化される一般則より。出典: NCBI Bookshelf / StatPearls: Biochemistry, Protein Catabolism, level=未確定）。');

// MED: ez-what 表現重複＋恒久不変の誤読防止
fix('ez-what', 'layperson_html', '食品の酵素がそのまま体内でそのまま働き続ける、と言い切ることは', '食品の酵素がそのままの形で体内で働き続ける、と言い切ることは');
fix('ez-what', 'layperson_html', '自分は減ったり使い切ったりせず、何度も繰り返し働ける</strong>こと。', '反応のたびに使い切られることはなく、くり返し働ける</strong>こと（ただし時間がたつと古くなり、体内でつねに作り替えられています）。');

// MED: ez-how Km は親和性の「近似」指標である旨を明示
fix('ez-how', 'professional_html', '<strong>Km（ミカエリス定数）</strong>は反応速度がVmaxの1/2となる基質濃度で、基質親和性の指標（低Km＝高親和性）とされる（根拠区分：公式値／出典: StatPearls: Physiology, ミカエリス-メンテン標準記述）。', '<strong>Km（ミカエリス定数）</strong>は反応速度がVmaxの1/2となる基質濃度（定義は公式値）で、一定条件下では基質親和性の近似指標として用いられる（低Km＝高親和性の傾向。厳密にはKm=(k₋₁+k₂)/k₁で親和性そのものではない）（出典: StatPearls: Physiology, ミカエリス-メンテン標準記述）。');
byKey['ez-how'].key_numbers = byKey['ez-how'].key_numbers.map(k =>
  k.label.includes('Km') ? { ...k, value: '反応速度がVmaxの1/2となる基質濃度（一定条件下で基質親和性の近似指標）' } : k
);

// MED: ez-condition 変性の可逆性の過度な断定を緩和
fix('ez-condition', 'professional_html', '高次構造の変性（denaturation）を招いて活性を失わせる（温度による変性は一般に不可逆的）。', '高次構造の変性（denaturation）を招いて活性を失わせる（温度による変性は多くの場合不可逆的だが、酵素や条件によっては可逆的なこともある）。');

// MED: ez-metabo 38ATP の表現と数値区分
fix('ez-metabo', 'professional_html', 'この現代的推定に基づくグルコース1分子あたりの総収量は約30〜32 ATPとされ、旧来の「38 ATP」は理論上限値であり実測と区別すべき点である。', 'この現代的推定に基づくグルコース1分子あたりの総収量は約30〜32 ATPとされる。旧来の「36〜38 ATP」はプロトン/ATP比を整数と仮定した古い化学量論計算値であり、非整数比を用いる現代の推定値（約30〜32）と区別すべきである。');
byKey['ez-metabo'].key_numbers = byKey['ez-metabo'].key_numbers.map(k =>
  k.label.includes('総ATP収量') ? { label: k.label, value: '約30〜32 ATP（旧来の36〜38は整数比を仮定した古い計算値）', basis: '公式値（現代的推定・StatPearls等の標準値／膜透過・シャトル効率考慮）' } : k
);

// MED: ez-myth Howell 出典の主体を特定しすぎない表現へ
byKey['ez-myth'].key_numbers = byKey['ez-myth'].key_numbers.map(k =>
  k.basis.includes('Howell') ? { ...k, basis: '仮説値（一部の代替医療系言説で主張される値であり、査読済みの科学的根拠はない）' } : k
);

// MED: ez-life 至適温度/変性温度の無出典「公式値」と45℃断定を是正
byKey['ez-life'].key_numbers = byKey['ez-life'].key_numbers.map(k => {
  if (k.label.includes('変性の目安')) return { label: k.label, value: '酵素により異なるが概ね40〜60℃台で変性しやすくなる', basis: '構造評価値（酵素依存／NCBI StatPearls: Proteins Enzymes）' };
  if (k.label.includes('至適温度')) return { ...k, basis: '公式値（NCBI StatPearls: Proteins Enzymes）' };
  if (k.label.includes('加速')) return { ...k, basis: '公式値（NCBI Bookshelf: The Cell, Cooper）' };
  if (k.label.includes('分類数')) return { ...k, basis: '公式値（IUBMB Enzyme Nomenclature）' };
  if (k.label.includes('至適pH')) return { ...k, basis: '公式値（NCBI StatPearls: Proteins Enzymes）' };
  return k;
});
fix('ez-life', 'professional_html', '概ね45℃超では変性しやすく立体構造と活性部位が破壊され活性が低下・消失する（根拠区分：公式値）', '酵素により異なるが概ね40〜60℃台で変性しやすくなり、立体構造と活性部位が破壊され活性が低下・消失する（根拠区分：構造評価値）');

// LOW: ez-cofactor B群の網羅性（B9/B12 追記）
fix('ez-cofactor', 'layperson_html', '<strong>ビタミンB1・B2・B3・B5・B6・B7（ビオチン）</strong>は、エネルギーづくりやアミノ酸の処理に使う道具の材料', '<strong>ビタミンB1・B2・B3・B5・B6・B7（ビオチン）に加え、B9（葉酸）・B12など</strong>は、エネルギーづくりやアミノ酸の処理に使う道具の材料');

// LOW: ez-class 検査基準値は施設・測定法で変動する旨を付記
fix('ez-class', 'professional_html', 'ALT真の正常値=男性29–33 IU/L・女性19–25 IU/L（出典: NCBI StatPearls, MSDマニュアル）。', 'ALT真の正常値=男性29–33 IU/L・女性19–25 IU/L（出典: NCBI StatPearls, MSDマニュアル）。ただし検査基準範囲は測定法・機器・施設で変動し、解釈は自施設の基準値による。');

// LOW: ez-antiox オキシドール例示の誤読を軽減
fix('ez-antiox', 'layperson_html', '少しおとなしい過酸化水素（オキシドールの成分）に変えます。', '少しおとなしい過酸化水素（消毒に使うオキシドールと同じ物質ですが、体内ではごく微量です）に変えます。');

// ================= カテゴリ構成 =================
const GROUPS = [
  { id: 'basics', label: '基礎編：酵素とは何か・どう働くか', desc: 'まずここから。酵素の正体、働く仕組み、条件、相棒（補酵素）、種類。', keys: ['ez-what', 'ez-how', 'ez-condition', 'ez-cofactor', 'ez-class'] },
  { id: 'body', label: '体のなかで酵素がしている仕事', desc: '消化・エネルギー・防御まで。生命活動のほぼすべてが酵素で動いている。', keys: ['ez-digest', 'ez-metabo', 'ez-antiox', 'ez-dna', 'ez-defense'] },
  { id: 'health', label: '健康・医療との関わり', desc: '酵素が欠けると何が起こるか、医療での使われ方、そして「健康の土台」と誤解の整理。', keys: ['ez-deficiency', 'ez-medical', 'ez-life', 'ez-myth'] },
];

// ================= HTMLユーティリティ =================
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function basisClass(b) {
  if (b.includes('公式値')) return 'b-official';
  if (b.includes('実測値')) return 'b-measured';
  if (b.includes('推定値') || b.includes('推測')) return 'b-estimate';
  if (b.includes('構造評価値')) return 'b-struct';
  if (b.includes('提供資料')) return 'b-provided';
  if (b.includes('仮説')) return 'b-hypo';
  return 'b-other';
}
function basisTag(b) {
  const m = b.match(/(公式値|実測値|推定値|構造評価値|提供資料内値|仮説値)/);
  return m ? m[1] : '参考';
}
function renderNumbers(kns) {
  if (!kns || !kns.length) return '';
  const rows = kns.map(k => `<tr><th>${esc(k.label)}</th><td><span class="num">${esc(k.value)}</span> <span class="basis ${basisClass(k.basis)}">${esc(basisTag(k.basis))}</span><span class="basis-full">${esc(k.basis)}</span></td></tr>`).join('');
  return `<div class="numbers"><h4>おもな数値・基準</h4><table>${rows}</table></div>`;
}
function renderSources(srcs) {
  if (!srcs || !srcs.length) return '';
  const items = srcs.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a></li>`).join('');
  return `<div class="src"><h4>出典・参考資料</h4><ul>${items}</ul></div>`;
}
function renderCard(s) {
  return `
  <article class="card" id="sec-${esc(s.key)}">
    <header class="card-head">
      <span class="icon" aria-hidden="true">${esc(s.icon)}</span>
      <div class="head-txt"><h3>${esc(s.title)}</h3><p class="tag">${esc(s.tagline || '')}</p></div>
    </header>
    <div class="lay"><span class="layer-badge lay-badge">わかりやすく</span>${s.layperson_html}</div>
    ${renderNumbers(s.key_numbers)}
    <details class="pro">
      <summary><span class="layer-badge pro-badge">医療関係者向けの根拠・機序</span><span class="sum-hint">機序・生化学・出典を表示 ▾</span></summary>
      <div class="pro-body">${s.professional_html}${renderSources(s.sources)}</div>
    </details>
  </article>`;
}
function renderGroup(g) {
  const cards = g.keys.map(k => byKey[k]).filter(Boolean).map(renderCard).join('\n');
  return `
  <section class="group" id="grp-${g.id}">
    <div class="group-head"><h2>${esc(g.label)}</h2><p>${esc(g.desc)}</p></div>
    <div class="cards">${cards}</div>
  </section>`;
}
function renderNav() {
  const parts = GROUPS.map(g => {
    const links = g.keys.map(k => byKey[k]).filter(Boolean)
      .map(s => `<a href="#sec-${esc(s.key)}">${esc(s.title.replace(/[—(（].*/, '').trim() || s.title)}</a>`).join('');
    return `<div class="nav-grp"><a class="nav-grp-title" href="#grp-${g.id}">${esc(g.label)}</a><div class="nav-links">${links}</div></div>`;
  }).join('');
  return `<nav class="toc" aria-label="目次">${parts}</nav>`;
}
function renderAllReferences() {
  const seen = new Map();
  for (const s of GROUPS.flatMap(g => g.keys).map(k => byKey[k]).filter(Boolean)) {
    for (const src of (s.sources || [])) if (!seen.has(src.url)) seen.set(src.url, src.name);
  }
  const groups = { '国際的な生化学・医学データベース（NCBI／StatPearls）': [], 'MSDマニュアル': [], 'Linus Pauling Institute': [], '日本の機関・学会': [], 'その他の専門機関・文献': [] };
  for (const [url, name] of seen) {
    if (url.includes('ncbi.nlm.nih.gov') || url.includes('pmc.ncbi') || url.includes('pubmed')) groups['国際的な生化学・医学データベース（NCBI／StatPearls）'].push({ url, name });
    else if (url.includes('msdmanuals')) groups['MSDマニュアル'].push({ url, name });
    else if (url.includes('lpi.oregonstate')) groups['Linus Pauling Institute'].push({ url, name });
    else if (url.includes('.go.jp') || url.includes('biophys.jp')) groups['日本の機関・学会'].push({ url, name });
    else groups['その他の専門機関・文献'].push({ url, name });
  }
  return Object.entries(groups).filter(([, v]) => v.length).map(([title, list]) => {
    const items = list.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a></li>`).join('');
    return `<div class="ref-block"><h3>${esc(title)}</h3><ul>${items}</ul></div>`;
  }).join('');
}

const totalTopics = GROUPS.flatMap(g => g.keys).length;

const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>酵素の学習ノート｜体でどう働くか・健康との関わり（根拠付き）</title>
<meta name="description" content="酵素が体の中でどのように働くのか、なぜ生命と健康に欠かせないのかを、一般の方にもわかりやすく、医療関係者も確認できる根拠（機序・出典・数値区分）とともにまとめた学習用資料。確立した生化学に絞り、確かな科学と広告的な主張を区別。NCBI/StatPearls・MSDマニュアル準拠。">
<meta property="og:type" content="article">
<meta property="og:title" content="酵素の学習ノート｜体でどう働くか・健康との関わり（根拠付き）">
<meta property="og:description" content="酵素が体でどう働き、なぜ健康に欠かせないかを、一般向け＋医療者向けの二層で解説。確立した生化学に絞り、確かな科学と広告的主張を区別した学習資料。">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="酵素の学習ノート｜体でどう働くか・健康との関わり">
<meta name="twitter:description" content="酵素の働きと健康との関わりを、根拠付きで一般向け＋医療者向けにまとめた学習資料。">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{
  --ink:#1a2630; --ink-soft:#41525e; --bg:#f4f6f8; --bg2:#e8eef2;
  --teal:#1160a8; --teal-d:#0b3f72; --teal-l:#e2edf7; --sand:#c9873b; --sand-d:#a56a24;
  --line:#d6dde3; --white:#ffffff; --pro:#123a52; --pro-l:#e7eff5;
  --shadow:0 6px 24px rgba(20,45,70,.08); --shadow-lg:0 12px 40px rgba(20,45,70,.12);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:"Noto Sans JP",system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.85;font-size:16px;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:"Noto Serif JP","Noto Sans JP",serif;line-height:1.45}
a{color:var(--teal-d)}
.wrap{max-width:1060px;margin:0 auto;padding:0 20px}
.topbar{position:sticky;top:0;z-index:50;background:rgba(244,246,248,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.topbar .wrap{display:flex;align-items:center;justify-content:space-between;height:56px;gap:12px}
.brand{font-family:"Noto Serif JP",serif;font-weight:700;font-size:15px;color:var(--teal-d);display:flex;align-items:center;gap:8px}
.brand .dot{width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,var(--teal),var(--sand));display:inline-block}
.toolbtn{border:1px solid var(--teal);background:var(--white);color:var(--teal-d);border-radius:999px;padding:7px 16px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;white-space:nowrap}
.toolbtn:hover{background:var(--teal);color:#fff}
.hero{background:radial-gradient(1200px 500px at 80% -10%,rgba(17,96,168,.16),transparent),linear-gradient(180deg,var(--bg2),var(--bg));border-bottom:1px solid var(--line);padding:56px 0 44px}
.hero .kicker{display:inline-block;background:var(--teal-l);color:var(--teal-d);font-weight:700;font-size:13px;padding:6px 14px;border-radius:999px;letter-spacing:.04em}
.hero h1{font-size:clamp(27px,4.6vw,44px);margin:18px 0 14px;color:var(--teal-d);letter-spacing:.01em}
.hero .lead{font-size:clamp(15px,2vw,18px);color:var(--ink-soft);max-width:780px;margin:0}
.stats{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
.stat{background:var(--white);border:1px solid var(--line);border-radius:14px;padding:14px 18px;box-shadow:var(--shadow);min-width:150px;flex:1}
.stat b{display:block;font-family:"Noto Serif JP",serif;font-size:26px;color:var(--teal);line-height:1.1}
.stat span{font-size:12.5px;color:var(--ink-soft)}
.howto{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-left:4px solid var(--sand);border-radius:12px;padding:16px 20px;margin:30px 0 6px;box-shadow:var(--shadow)}
.howto .hi{font-size:22px}
.howto p{margin:.2em 0;font-size:14.5px;color:var(--ink-soft)}
.howto b{color:var(--ink)}
.toc{margin:26px 0 6px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px 22px;box-shadow:var(--shadow)}
.nav-grp{padding:10px 0;border-bottom:1px dashed var(--line)}
.nav-grp:last-child{border-bottom:0}
.nav-grp-title{display:block;font-family:"Noto Serif JP",serif;font-weight:700;color:var(--teal-d);text-decoration:none;margin-bottom:8px;font-size:15px}
.nav-links{display:flex;flex-wrap:wrap;gap:8px}
.nav-links a{font-size:13px;text-decoration:none;color:var(--ink-soft);background:var(--bg2);border:1px solid var(--line);border-radius:999px;padding:5px 13px;transition:.15s}
.nav-links a:hover{background:var(--teal);color:#fff;border-color:var(--teal)}
.group{margin:50px 0}
.group-head{border-left:5px solid var(--teal);padding-left:16px;margin-bottom:24px}
.group-head h2{font-size:clamp(20px,3vw,27px);margin:0 0 4px;color:var(--teal-d)}
.group-head p{margin:0;color:var(--ink-soft);font-size:14.5px}
.cards{display:grid;gap:22px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px 28px;box-shadow:var(--shadow);scroll-margin-top:70px}
.card-head{display:flex;gap:16px;align-items:center;margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.card-head .icon{font-size:34px;background:var(--teal-l);width:60px;height:60px;min-width:60px;border-radius:15px;display:flex;align-items:center;justify-content:center}
.card-head h3{margin:0;font-size:22px;color:var(--ink)}
.card-head .tag{margin:4px 0 0;color:var(--teal-d);font-size:13.5px;font-weight:500}
.layer-badge{display:inline-block;font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;margin-bottom:6px;letter-spacing:.03em}
.lay-badge{background:var(--teal-l);color:var(--teal-d)}
.pro-badge{background:var(--pro-l);color:var(--pro)}
.lay p{margin:.5em 0}
.lay ul,.pro-body ul{margin:.5em 0;padding-left:1.3em}
.lay li,.pro-body li{margin:.35em 0}
.lay strong{color:var(--teal-d)}
.numbers{margin:18px 0 4px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:14px 18px}
.numbers h4{margin:0 0 10px;font-size:14px;color:var(--ink-soft)}
.numbers table{width:100%;border-collapse:collapse;font-size:13.5px}
.numbers th{text-align:left;font-weight:500;color:var(--ink-soft);padding:7px 10px 7px 0;vertical-align:top;width:52%;border-top:1px solid var(--line)}
.numbers td{padding:7px 0;vertical-align:top;border-top:1px solid var(--line)}
.numbers tr:first-child th,.numbers tr:first-child td{border-top:0}
.num{font-weight:700;color:var(--ink)}
.basis{display:inline-block;font-size:10.5px;font-weight:700;padding:1px 7px;border-radius:5px;margin-left:6px;vertical-align:middle}
.basis-full{display:block;font-size:11px;color:#8a8f96;margin-top:2px}
.b-official{background:#e0edf7;color:#0b3f72}
.b-measured{background:#e6eef6;color:#254a6e}
.b-estimate{background:#f6ece0;color:#8a5a1a}
.b-struct{background:#efe9f4;color:#5a3f7a}
.b-provided{background:#f0efe6;color:#6a6a4a}
.b-hypo{background:#f7e3e3;color:#8a3a3a}
.b-other{background:#eee;color:#555}
.pro{margin-top:18px;border:1px solid var(--pro-l);border-radius:12px;overflow:hidden;background:linear-gradient(180deg,#fbfdfe,#fff)}
.pro summary{list-style:none;cursor:pointer;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;user-select:none;background:var(--pro-l)}
.pro summary::-webkit-details-marker{display:none}
.pro summary .sum-hint{font-size:12.5px;color:var(--pro);font-weight:700}
.pro-body{padding:18px 22px;font-size:14.5px;color:var(--ink-soft)}
.pro-body p{margin:.6em 0}
.pro-body strong{color:var(--pro)}
.src{margin-top:14px;background:var(--bg);border-radius:10px;padding:12px 16px}
.src h4{margin:0 0 8px;font-size:13px;color:var(--ink-soft)}
.src ul{margin:0;padding-left:1.2em}
.src li{margin:.3em 0;font-size:12.5px;word-break:break-word}
.refs{margin:56px 0;background:#fff;border:1px solid var(--line);border-radius:18px;padding:30px 30px;box-shadow:var(--shadow)}
.refs h2{margin:0 0 6px;color:var(--teal-d);font-size:24px}
.refs .refsub{color:var(--ink-soft);font-size:14px;margin:0 0 18px}
.ref-grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.ref-block h3{font-size:15px;color:var(--pro);margin:0 0 8px;border-bottom:2px solid var(--pro-l);padding-bottom:5px}
.ref-block ul{margin:0;padding-left:1.1em}
.ref-block li{font-size:12.5px;margin:.35em 0;word-break:break-word}
.disclaimer{background:#fff7ec;border:1px solid #e7d4a8;border-radius:14px;padding:20px 24px;margin:30px 0;font-size:13.5px;color:#6b5327}
.disclaimer h3{margin:0 0 8px;color:#8a5a1a;font-size:16px}
.disclaimer p{margin:.4em 0}
.related{display:flex;gap:14px;align-items:center;background:linear-gradient(180deg,var(--teal-l),#fff);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:16px 20px;margin:44px 0 0;box-shadow:var(--shadow)}
.related .rel-ic{font-size:26px}
.related b{color:var(--teal-d)}
.related p{margin:.25em 0 0;font-size:14px;color:var(--ink-soft)}
.related a{font-weight:700}
footer{background:var(--teal-d);color:#d5e3f0;padding:34px 0;margin-top:40px;font-size:13px}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;align-items:center}
footer a{color:#fff}
@media (max-width:620px){
  body{font-size:15px}
  .card{padding:20px 18px}
  .card-head .icon{width:50px;height:50px;min-width:50px;font-size:28px}
  .numbers th{width:auto;display:block;padding-bottom:0;border-top:1px solid var(--line)}
  .numbers td{display:block;padding-top:2px;padding-bottom:10px}
  .numbers tr:first-child td{border-top:0}
  .stat{min-width:120px}
}
@media print{
  .topbar,.toc,.toolbtn,.howto{display:none}
  .pro{border:1px solid #ccc}
  .pro-body{display:block!important}
  .card{break-inside:avoid;box-shadow:none}
}
</style>
</head>
<body>
<header class="topbar">
  <div class="wrap">
    <div class="brand"><span class="dot"></span>酵素の学習ノート</div>
    <button class="toolbtn" id="toggleAll">医療者向けをすべて開く</button>
  </div>
</header>

<section class="hero">
  <div class="wrap">
    <span class="kicker">学習用資料 ／ 一般の方＋医療関係者向け</span>
    <h1>酵素はどのように体に働きかけるのか<br>― なぜ生命と健康に欠かせないか ―</h1>
    <p class="lead">酵素は、体の中で起こる化学反応を助ける「生体触媒」です。消化・代謝・エネルギー・解毒・DNAの修復・止血まで、生命活動のほぼすべてが酵素で動いています。本資料は酵素の働きと健康との関わりを、<strong>一般の方にもわかりやすく</strong>、かつ<strong>医療関係者も確認できる根拠（機序・出典・数値の区分）</strong>とともに整理した学習ノートです。<strong>確立した生化学に絞り</strong>、確かな科学と広告で語られる主張（酵素ドリンク等）を区別しています。</p>
    <div class="stats">
      <div class="stat"><b>数千種</b><span>体内で働く酵素の種類（すべて体内で合成される）</span></div>
      <div class="stat"><b>10⁶倍〜</b><span>反応を速める力（活性化エネルギーを下げる）</span></div>
      <div class="stat"><b>7分類</b><span>反応の種類による国際分類（EC番号）</span></div>
      <div class="stat"><b>${totalTopics}項目</b><span>本資料で個別に解説するトピック</span></div>
    </div>
  </div>
</section>

<main class="wrap">
  <div class="howto">
    <span class="hi">📖</span>
    <div>
      <p><b>この資料の使い方：</b>各項目はまず<b>「わかりやすく」</b>の解説から読めます。より詳しい生化学的な機序・数値・出典は、各項目の<b>「医療関係者向けの根拠・機序」</b>を開くと表示されます（右上のボタンで一括開閉も可能）。</p>
      <p>数値には<b>根拠の区分</b>（<span class="basis b-official">公式値</span>＝教科書・公的機関の値／<span class="basis b-measured">実測値</span>／<span class="basis b-estimate">推定値</span>／<span class="basis b-struct">構造評価値</span>／<span class="basis b-hypo">仮説値</span>＝科学的に未確立）を付けています。</p>
    </div>
  </div>

  ${renderNav()}

  ${GROUPS.map(renderGroup).join('\n')}

  <section class="related">
    <span class="rel-ic">📚</span>
    <div><b>関連する学習ノート</b><p>同じシリーズの<a href="https://mineral-education-lp.vercel.app" target="_blank" rel="noopener noreferrer">ミネラルの学習ノート（なぜ必要か・不足で何が起こるか）</a>もあります。酵素の多くはビタミン・ミネラルを「相棒（補酵素・補因子）」として働くため、あわせて読むと理解が深まります。</p></div>
  </section>

  <section class="refs" id="references">
    <h2>出典・参考資料</h2>
    <p class="refsub">本資料で参照した主な情報源です（機関別）。記述・数値の一次確認にご利用ください。</p>
    <div class="ref-grid">${renderAllReferences()}</div>
  </section>

  <section class="disclaimer">
    <h3>ご利用にあたっての注意（免責）</h3>
    <p>本資料は酵素の生化学・生理に関する<b>一般的な知識を教育目的で整理したもの</b>であり、特定の疾病の診断・治療・予防や、特定商品（酵素食品・酵素ドリンク・サプリメント等）の効果を保証・推奨するものではありません。</p>
    <p>「経口の酵素食品で体内の酵素が増える・代謝が上がる」といった主張は<b>確立した科学では裏づけられていません</b>（口から摂った酵素はタンパク質として消化・分解されます）。本資料は確かな科学と広告的な主張を区別して記載しています。</p>
    <p>検査値（AST/ALT等）や治療（酵素補充療法・血栓溶解薬等）に関する記述は仕組みの説明であり、診断・投与の判断は医師・薬剤師など専門職の領域です。数値・基準は改定・施設差があるため、正確な最新値は各出典の原典をご確認ください。</p>
  </section>
</main>

<footer>
  <div class="wrap">
    <div>酵素の学習ノート（作成: 2026年7月）｜出典: NCBI Bookshelf/StatPearls・MSDマニュアル・Linus Pauling Institute 他</div>
    <div><a href="https://mineral-education-lp.vercel.app" target="_blank" rel="noopener noreferrer">🔗 姉妹版：ミネラルの学習ノート</a> ｜ <a href="#references">出典一覧へ</a></div>
  </div>
</footer>

<script>
(function(){
  var btn=document.getElementById('toggleAll');
  var det=Array.prototype.slice.call(document.querySelectorAll('details.pro'));
  var open=false;
  btn.addEventListener('click',function(){
    open=!open;det.forEach(function(d){d.open=open;});
    btn.textContent=open?'医療者向けをすべて閉じる':'医療者向けをすべて開く';
  });
})();
</script>
</body>
</html>`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), html, 'utf8');
console.log('OK topics=' + totalTopics + ' bytes=' + Buffer.byteLength(html, 'utf8') + ' reviewIssues=' + (review.issues ? review.issues.length : 0));
