// 每期保留原有编号。topics 仅表示主题索引，不表示原刊篇目。
const sections = {
 MODE:'时尚、服装与纺织', MUSIK:'音乐与声音艺术', KUNST:'艺术与展览',
 DESIGN:'设计与建筑', FILM:'电影与影像', KULTUR:'文化与社会'
};
const catalogue = [
 ['010','2026-12-19','Spuren der Zeit','时间的痕迹',{
 KUNST:'莫卧儿植物绘画、玉器、Hiroshi Gozu、Precious Okoyomon、蜷川实花',MUSIK:'Meredith Monk'}],
 ['009','2026-12-18','Zwischen den Welten','世界之间',{
 MODE:'Madame Grès',KUNST:'Leonor Fini、Kim Tschang-Yeul、Robert Lazzarini、ARTE MUSEUM',MUSIK:'Dead Can Dance、Ennio Morricone',FILM:'Mārama',KULTUR:'Gaston Bachelard'}],
 ['008','2026-12-17','Die Grammatik der Textur','肌理的语法',{
 MODE:'马达加斯加 Merina 丝织物、Reiko Sudō、NUNO、Issey Miyake',MUSIK:'Steve Reich、细野晴臣、Alice Coltrane',FILM:'Yuri Norstein、Francesca Yarbusova',KUNST:'Henry Darger、Jermayne MacAgy、Anni Albers'}],
 ['007','2026-12-16','Die Kunst des Spielens','游戏的艺术',{
 MODE:'FIT',KUNST:'Alexander Calder、Amalia Pica',DESIGN:'Charles 与 Ray Eames',MUSIK:'Claude Debussy、Leroy Anderson、Yellow Magic Orchestra',FILM:'Jiří Trnka',KULTUR:'Johan Huizinga'}],
 ['006','2026-12-15','','主题待核实',{}],
 ['005','2026-12-14','Andere Modernen','其他现代性',{
 KUNST:'National Gallery Singapore、Jesús Rafael Soto、Zanele Muholi、Shilpa Gupta',DESIGN:'Lina Bo Bardi',MODE:'Zuzu Angel',MUSIK:'João Gilberto',FILM:'Cinema Novo、Glauber Rocha、Nelson Pereira dos Santos',KULTUR:'Edward Said'}],
 ['004','2026-12-13','Die Erfindung der Form','形式的发明',{
 MODE:'Palais Galliera、Virgil Abloh',KUNST:'Seydou Keïta、Malick Sidibé、Oskar Schlemmer',MUSIK:'Kraftwerk、Daft Punk',FILM:'Norman McLaren',DESIGN:'Bruno Munari'}],
 ['003','2026-12-12','Die Ästhetik der Stille','寂静的美学',{
 KUNST:'Vilhelm Hammershøi、Agnes Martin、长谷川等伯',MODE:'Jil Sander',DESIGN:'安藤忠雄',MUSIK:'Morton Feldman、Federico Mompou',FILM:'小津安二郎',KULTUR:'谷崎润一郎'}],
 ['002','2026-12-11','Die Stadt und ihre Sinne','城市及其感官',{
 DESIGN:'Herzog & de Meuron',MODE:'FRUiTS',KUNST:'Cyprien Gaillard、Marisol、Alex Da Corte、Saul Leiter',MUSIK:'Pharoah Sanders、James Brandon Lewis',KULTUR:'Jane Jacobs'}],
 ['001','2026-12-10','Die Sprache des Materials','材料的语言',{
 MODE:'Reiko Sudō、NUNO、Issey Miyake、克什米尔刺绣',KUNST:'El Anatsui、Anni Albers',MUSIK:'Steve Reich、Philip Glass',FILM:'Maya Deren'}]
].map(([id,date,de,zh,topics])=>({id,date,de,zh,topics}));

const flowers = {
 src:'composite.jpg', alt:'蓝金边框里，两枝纤细的花茎从同一簇绿叶伸出，顶端分别开着粉红色的花。',
 name:'Botanical Painting: Composite Flower', credit:'印度，约 1630 年，纸本不透明颜料。The Metropolitan Museum of Art，2022.191，公版。',
 url:'https://www.metmuseum.org/art/collection/search/838376'
};
const studies = {
 src:'studies.jpg',alt:'一张横向纸页上的十九株花卉墨稿，花冠与叶片各有不同。',
 name:'Flower Studies',credit:'印度，约 1650 年，纸本水墨。The Metropolitan Museum of Art，2022.192，公版。',
 url:'https://www.metmuseum.org/art/collection/search/825613'
};
Object.assign(catalogue.find(i=>i.id==='010'),{
 season:'Winter 2026',cover:[flowers,studies],
 intro:'从莫卧儿画册中的花枝，到 Meredith Monk 的人声，线条与呼吸如何记录时间。',
 supplement:[
 {slug:'flower',section:'KUNST',title:'一株花，两种观察方法',subtitle:'莫卧儿画册中的写生与组合',
 blocks:[
 '左边的花正面朝向我们，五瓣在花心相接，右上方那朵却转过身去，露出绿色的花萼。两朵花之间的空隙，恰好容得下目光沿着细茎向下走一遍。到纸页下端，两条曲线才在一簇掌状的叶片中会合。',
 flowers,
 '这幅约作于 1630 年的印度画页有一个很容易被忽略的地方。花茎、叶和花来自不同植物。画家把它们接在一起，靠茎在叶腋处的转折，给了这株想象中的植物一套可信的生长结构。画中一开一合的花苞，也让各个局部看起来像同一个生命在不同时间的样子。',
 '再看稍晚的这张墨稿。十九种花并列在同一张纸上。没有地平线，根部也不共用一块土。花冠偏向哪一边，叶片怎样贴着茎舒展，几笔就能看出差别。纸上相邻的植物可以逐一比较，画家也可以把这些形态分别记下来。',
 studies,
 '两张纸的用途留下了不同的边界。彩绘的蓝金边框把一株花从周围隔开，墨稿中的一株花则需要邻近的另一株作为参照。两件作品相隔约二十年，时间更晚的墨稿不能充当先前彩绘的底稿。把它们并置，能看见细致观察怎样同时服务于辨认和想象。'
 ],sources:[[flowers.name,flowers.url],[studies.name,studies.url]]},
 {slug:'dolmen',section:'MUSIK',title:'一张唱片里的两种时长',subtitle:'Meredith Monk · Dolmen Music',
 blocks:[
 '在 Meredith Monk 的《Dolmen Music》里，曲目表本身就给出了一张结构图。依照 ECM 的唱片记录，前四首从《Gotham Lullaby》到《Biography》，合计 22 分 42 秒。最后一首同名作品独占 23 分 39 秒。五个曲名把整张唱片分成了时长近乎相等的两半。',
 '前半张，每换一次曲名，声音就有了一个新的起点。《Gotham Lullaby》里，钢琴把相似的音型反复放回原处，人声却在元音上滑动，时而收窄，时而突然撑开。钢琴给出了可以计数的拍子，嗓音的长短还受一口气能走多远的制约。',
 {music:'https://music.apple.com/cn/album/dolmen-music/1452634824',label:'Meredith Monk · Dolmen Music'},
 '到第五轨，唱片把六个有名字的段落留在同一条时间轴上。《Wa-Ohs》《Rain》《Pine Tree Lullaby》之间的分界，需要从声音内部去听。一组嗓音持续着，另一组用短促的音节切入。每次重叠都会改变原本那条长音的轮廓。前半张由换曲标出的间隔，在这里交给了声部的进入与退出。'
 ],sources:[['ECM Records · Dolmen Music, ECM 1197','https://ecmrecords.com/product/dolmen-music-meredith-monk/']]}
 ]
});

module.exports={sections,catalogue};
