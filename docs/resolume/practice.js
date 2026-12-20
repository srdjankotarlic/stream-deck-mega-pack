(() => {
  const i18n = {
    en:['One clip or the whole column?', 'Browser simulation only. No hardware connection. Try GRID, FILL, then BOTH.', 'On a real deck, CHECK would ask Resolume for its version. This simulation sends nothing.', 'GRID launches the grid on layer 1.', 'FILL changes only layer 1. The marker layer stays as it was.', 'BOTH launches column 2. You get a solid background plus the X on layer 2.', 'The X stays up because a single clip left layer 2 alone. Reset to clear it.', 'Reset','Free Lite ZIP','Full pack on itch.io'],
    de:['Ein Clip oder die ganze Spalte?', 'Simulation im Browser ohne Geräteverbindung. Drücke GRID, FILL und dann BOTH.', 'CHECK würde die Resolume-Version abfragen. Hier wird nichts gesendet.', 'GRID zeigt das Raster auf Ebene 1.', 'FILL ändert nur Ebene 1. Ebene 2 bleibt unverändert.', 'BOTH startet Spalte 2 mit Farbfläche und X auf Ebene 2.', 'Das X bleibt stehen, weil Ebene 2 unverändert ist. Zum Löschen zurücksetzen.', 'Zurücksetzen','Lite kostenlos','Gesamtpaket auf itch.io'],
    es:['¿Un clip o toda la columna?', 'Simulación en el navegador sin conectar equipos. Pulsa GRID, FILL y luego BOTH.', 'En el dispositivo, CHECK consultaría la versión de Resolume. Aquí no se envía nada.', 'GRID muestra la cuadrícula en la capa 1.', 'FILL cambia el fondo en la capa 1 sin tocar la capa 2.', 'BOTH lanza la columna 2. Aparecen el fondo y la X en la capa 2.', 'La X sigue visible porque el clip solo cambia la capa 1. Reinicia para borrarla.', 'Reiniciar','Lite gratis','Paquete en itch.io'],
    fr:['Un clip ou toute la colonne ?', 'Simulation dans le navigateur, sans connexion au matériel. Essayez GRID, FILL puis BOTH.', 'CHECK demanderait la version de Resolume. Ici, aucune commande n’est envoyée.', 'GRID affiche la grille sur le calque 1.', 'FILL change le fond sans toucher au calque 2.', 'BOTH lance la colonne 2 avec un fond uni et un X sur le calque 2.', 'Le X reste visible car le clip ne modifie que le premier calque. Réinitialisez pour l’effacer.', 'Réinitialiser','Lite gratuit','Pack sur itch.io'],
    pt:['Um clipe ou a coluna inteira?', 'Simulação no navegador sem conectar equipamentos. Teste GRID, FILL e depois BOTH.', 'No aparelho, CHECK consultaria a versão do Resolume. Aqui nada é enviado.', 'GRID mostra a grade na camada 1.', 'FILL altera apenas o fundo da camada 1.', 'BOTH dispara a coluna 2 com a cor de fundo e o X na camada 2.', 'O X continua visível porque o clipe não alterou a camada 2. Reinicie para apagar.', 'Reiniciar','Lite grátis','Pacote no itch.io'],
    ja:['クリップ単体と列全体の違い', '機器に接続しないブラウザ内のシミュレーションです。GRID、FILL、BOTH の順に押してください。', '実機では CHECK で Resolume のバージョンを確認します。ここでは何も送信しません。', 'GRID でレイヤー 1 にグリッドを表示します。', 'FILL はレイヤー 1 の背景だけを変更します。', 'BOTH は 2 列目を再生し、背景とレイヤー 2 の X を表示します。', 'レイヤー 2 は変わらないので X が残ります。リセットで消せます。', 'リセット','無料の Lite 版','itch.io で全製品版を見る'],
    ko:['클립 하나와 열 전체의 차이', '장비에 연결하지 않는 브라우저 모의 연습입니다. GRID, FILL, BOTH 순서로 눌러 보세요.', '실제 장치에서 CHECK는 Resolume 버전을 확인합니다. 여기서는 아무것도 전송하지 않습니다.', 'GRID는 레이어 1에 격자를 표시합니다.', 'FILL은 레이어 1의 배경만 바꿉니다.', 'BOTH는 두 번째 열 전체를 실행해 배경과 레이어 2의 X를 표시합니다.', '레이어 2는 그대로라 X가 남습니다. 초기화하면 사라집니다.', '초기화','무료 Lite 버전','itch.io 전체 패키지'],
    sr:['Jedan klip ili cela kolona?', 'Simulacija u pregledaču bez povezivanja sa uređajem. Pritisni GRID, FILL, pa BOTH.', 'Na uređaju CHECK traži verziju Resolume-a. Ovde se ništa ne šalje.', 'GRID prikazuje mrežu na prvom sloju.', 'FILL menja samo pozadinu na prvom sloju.', 'BOTH pokreće drugu kolonu. Vidi se pozadina i X na drugom sloju.', 'X ostaje jer pojedinačni klip ne menja drugi sloj. Vrati na početak da ukloniš X.', 'Na početak','Besplatni Lite','Ceo paket na itch.io']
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
