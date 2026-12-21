(() => {
  const i18n = {
    en:['One clip or the whole column?', 'Browser simulation only. No hardware connection. Try GRID, FILL, then BOTH.', 'On a real deck, CHECK would ask Resolume for its version. This simulation sends nothing.', 'GRID launches the grid on layer 1.', 'FILL changes only layer 1. The marker layer stays as it was.', 'BOTH launches column 2. You get a solid background plus the X on layer 2.', 'The X stays up because a single clip left layer 2 alone. Reset to clear it.', 'Reset',
      'Download Lite free · ZIP',
      'See the price on itch.io',
      'All four keys in this demo work with Lite. You get 20 presets.',
      'Building a deck for a full show? Get 120 Prism presets (60 animated) and 120 separate Resolume icons.',
      '9 plugins · 5 icon packs · Pay once'],
    de:['Ein Clip oder die ganze Spalte?', 'Simulation im Browser ohne Geräteverbindung. Drücke GRID, FILL und dann BOTH.', 'CHECK würde die Resolume-Version abfragen. Hier wird nichts gesendet.', 'GRID zeigt das Raster auf Ebene 1.', 'FILL ändert nur Ebene 1. Ebene 2 bleibt unverändert.', 'BOTH startet Spalte 2 mit Farbfläche und X auf Ebene 2.', 'Das X bleibt stehen, weil Ebene 2 unverändert ist. Zum Löschen zurücksetzen.', 'Zurücksetzen',
      'Lite kostenlos laden · ZIP',
      'Preis auf itch.io ansehen',
      'Alle vier Tasten dieser Demo funktionieren mit Lite. Du bekommst 20 Presets.',
      'Für eine ganze Show bekommst du 120 Prism-Presets (60 animiert) und 120 separate Resolume-Icons.',
      '9 Plug-ins · 5 Icon-Pakete · Einmalzahlung'],
    es:['¿Un clip o toda la columna?', 'Simulación en el navegador sin conectar equipos. Pulsa GRID, FILL y luego BOTH.', 'En el dispositivo, CHECK consultaría la versión de Resolume. Aquí no se envía nada.', 'GRID muestra la cuadrícula en la capa 1.', 'FILL cambia el fondo en la capa 1 sin tocar la capa 2.', 'BOTH lanza la columna 2. Aparecen el fondo y la X en la capa 2.', 'La X sigue visible porque el clip solo cambia la capa 1. Reinicia para borrarla.', 'Reiniciar',
      'Descargar Lite gratis · ZIP',
      'Ver el precio en itch.io',
      'Lite incluye 20 ajustes predefinidos y permite usar las cuatro teclas de la demo.',
      '¿Preparas todo un espectáculo? Incluye 120 ajustes de Prism (60 animados) y 120 iconos independientes para Resolume.',
      '9 plugins · 5 paquetes de iconos · Pago único'],
    fr:['Un clip ou toute la colonne ?', 'Simulation dans le navigateur, sans connexion au matériel. Essayez GRID, FILL puis BOTH.', 'CHECK demanderait la version de Resolume. Ici, aucune commande n’est envoyée.', 'GRID affiche la grille sur le calque 1.', 'FILL change le fond sans toucher au calque 2.', 'BOTH lance la colonne 2 avec un fond uni et un X sur le calque 2.', 'Le X reste visible car le clip ne modifie que le premier calque. Réinitialisez pour l’effacer.', 'Réinitialiser',
      'Télécharger Lite gratuitement · ZIP',
      'Voir le prix sur itch.io',
      'Les quatre touches de la démo fonctionnent avec Lite, qui comprend 20 préréglages.',
      'Pour préparer tout un spectacle, profitez de 120 préréglages Prism (dont 60 animés) et de 120 icônes distinctes pour Resolume.',
      '9 plug-ins · 5 packs d’icônes · Achat unique'],
    pt:['Um clipe ou a coluna inteira?', 'Simulação no navegador sem conectar equipamentos. Teste GRID, FILL e depois BOTH.', 'No aparelho, CHECK consultaria a versão do Resolume. Aqui nada é enviado.', 'GRID mostra a grade na camada 1.', 'FILL altera apenas o fundo da camada 1.', 'BOTH dispara a coluna 2 com a cor de fundo e o X na camada 2.', 'O X continua visível porque o clipe não alterou a camada 2. Reinicie para apagar.', 'Reiniciar',
      'Baixar Lite grátis · ZIP',
      'Ver preço no itch.io',
      'As quatro teclas da demonstração funcionam no Lite, que inclui 20 predefinições.',
      'Vai montar um show inteiro? Use 120 predefinições do Prism (60 animadas) e 120 ícones avulsos para o Resolume.',
      '9 plugins · 5 pacotes de ícones · Pagamento único'],
    ja:['クリップ単体と列全体の違い', '機器に接続しないブラウザ内のシミュレーションです。GRID、FILL、BOTH の順に押してください。', '実機では CHECK で Resolume のバージョンを確認します。ここでは何も送信しません。', 'GRID でレイヤー 1 にグリッドを表示します。', 'FILL はレイヤー 1 の背景だけを変更します。', 'BOTH は 2 列目を再生し、背景とレイヤー 2 の X を表示します。', 'レイヤー 2 は変わらないので X が残ります。リセットで消せます。', 'リセット',
      'Lite 版を無料で入手 · ZIP',
      'itch.io で価格を見る',
      '無料の Lite 版には 20 種類のプリセットがあり、このデモの 4 つのキーをすべて使えます。',
      '本番用のデッキには、Prism のプリセット 120 種類（うち 60 種類はアニメーション付き）と、別途 Resolume 用アイコン 120 種類が使えます。',
      'プラグイン 9 種類 · アイコンパック 5 種類 · 買い切り'],
    ko:['클립 하나와 열 전체의 차이', '장비에 연결하지 않는 브라우저 모의 연습입니다. GRID, FILL, BOTH 순서로 눌러 보세요.', '실제 장치에서 CHECK는 Resolume 버전을 확인합니다. 여기서는 아무것도 전송하지 않습니다.', 'GRID는 레이어 1에 격자를 표시합니다.', 'FILL은 레이어 1의 배경만 바꿉니다.', 'BOTH는 두 번째 열 전체를 실행해 배경과 레이어 2의 X를 표시합니다.', '레이어 2는 그대로라 X가 남습니다. 초기화하면 사라집니다.', '초기화',
      'Lite 무료 다운로드 · ZIP',
      'itch.io에서 가격 보기',
      'Lite에는 프리셋 20개가 포함되어 있어 데모의 키 4개를 모두 사용할 수 있습니다.',
      '공연용 덱을 구성한다면 Prism 프리셋 120개(애니메이션 60개 포함)와 별도의 Resolume 아이콘 120개를 활용하세요.',
      '플러그인 9개 · 아이콘 팩 5개 · 일회성 결제'],
    sr:['Jedan klip ili cela kolona?', 'Simulacija u pregledaču bez povezivanja sa uređajem. Pritisni GRID, FILL, pa BOTH.', 'Na uređaju CHECK traži verziju Resolume-a. Ovde se ništa ne šalje.', 'GRID prikazuje mrežu na prvom sloju.', 'FILL menja samo pozadinu na prvom sloju.', 'BOTH pokreće drugu kolonu. Vidi se pozadina i X na drugom sloju.', 'X ostaje jer pojedinačni klip ne menja drugi sloj. Vrati na početak da ukloniš X.', 'Na početak',
      'Preuzmi besplatni Lite · ZIP',
      'Pogledaj cenu na itch.io',
      'Lite sadrži 20 unapred podešenih tastera. Možeš da koristiš sva četiri tastera iz ove vežbe.',
      'Spremaš ceo nastup? Dobijaš 120 unapred podešenih Prism tastera (60 animiranih) i 120 zasebnih ikonica za Resolume.',
      '9 dodataka · 5 paketa ikonica · Jednokratno plaćanje']
  };
  const root=document.querySelector('#test');
  const keys=[...root.querySelectorAll('.keys button')];
  const screen=root.querySelector('.screen'), locale=root.querySelector('select');
  const lang=navigator.language.split('-')[0];
  locale.value=Object.hasOwn(i18n,lang)?lang:'en';
  let last=1, marker=false, bg='grid';
  function render(){
    const txt=i18n[locale.value];
    root.lang=locale.value;
    root.querySelectorAll('[data-t]').forEach(e=>e.textContent=txt[e.dataset.t]);
    keys.forEach((k,i)=>k.setAttribute('aria-pressed',String(i===last)));
    screen.dataset.bg=bg;
    screen.dataset.mark=marker?'yes':'no';
    screen.querySelector('b').textContent=(bg==='grid'?'L1 · C1':'L1 · C2')+(marker?'   +   L2 · C2':'');
    root.querySelector('output').textContent=txt[marker&&(last===1||last===2)?6:last+2];
  }
  keys.forEach((key,i)=>key.onclick=()=>{
    last=i;
    if(i>0)bg=i===1?'grid':'fill';
    if(i===3)marker=true;
    render();
  });
  root.querySelector('#clear').onclick=()=>{marker=false;keys[1].click()};
  locale.onchange=render;
  render();
})();
