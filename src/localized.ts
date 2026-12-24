// Paired cues are ordered by the target property they set, then its inverse.
// Entries describe English action concepts. A shared family does not certify an object.
export const families = ["open","visible","expanded","next","playing","muted","fullscreen","zoom","selected","enabled","locked","sorted","undo","added","theme","increase"] as const;
type Family = typeof families[number];
const phrases: Record<string,string> = {
en:"open|launch/close|dismiss|exit;show|display|reveal/hide|conceal;expand|unfold|expanded/collapse|fold|collapsed;next|forward|advance/previous|prev|back|prior;play|resume|start/pause|stop;mute|turn sound off/unmute|turn sound on;fullscreen|full screen|enter fullscreen/exit fullscreen|exit full screen|leave fullscreen|non-fullscreen;zoom in|magnify/zoom out|shrink;select|selected/deselect|unselect|unselected;enable|activate/disable|deactivate;lock/unlock;ascending/descending;undo/redo;add|insert/remove|delete;dark/light;increase/decrease",
es:"abrir/cerrar;mostrar|ver/ocultar|oculta;expandir|desplegar/contraer|plegar|colapsar|reducir;siguiente|próximo|siguientes|próxima/anterior|previo|anteriores;reproducir|reanudar/pausa|pausar|detener;silenciar|desactivar sonido|desactivar el sonido/activar el sonido|activar sonido|reactivar sonido; pantalla completa/salir de pantalla completa|salir de la pantalla completa;acercar|ampliar/alejar|reducir;seleccionar/deseleccionar|anular selección|quitar selección|desmarcar;activar|habilitar/desactivar|deshabilitar;bloquear/desbloquear;ascendente/descendente;deshacer/rehacer;añadir|agregar/eliminar|quitar;oscuro/claro;aumentar/disminuir",
fr:"ouvrir/fermer;afficher|montrer|montre/masquer|cacher|masque;développer|déplier|dépliée/réduire|replier|effondrement|repliée;suivant|suivante|suivants|suivantes/précédent|précédente|précédents|précédentes;lecture|lire|reprendre/pause|arrêter;couper le son|muet|mettre en sourdine/rétablir le son|activer le son;plein écran/quitter le plein écran;zoom avant|agrandir|zoomer/zoom arrière|réduire le zoom|dézoomer;sélectionner|sélectionnés|sélectionnée/désélectionner|désélectionnés|désélectionnée;activer/désactiver;verrouiller/déverrouiller;croissant/décroissant;annuler/rétablir|refaire;ajouter/supprimer|retirer;sombre/clair;augmenter|incrémenter/diminuer|décrémenter",
de:"öffnen/schließen;anzeigen|einblenden|zeigen/ausblenden|verbergen;erweitern|ausklappen|aufklappen|erweitert/reduzieren|einklappen|zuklappen|reduziert;nächste|nächster|nächstes|weiter|vorwärts|nächsten|nächtes/vorherige|vorheriger|vorheriges|zurück|vorige|letzter|letztes|vorherigen;abspielen|wiedergabe|starten/pause|pausieren|anhalten;stummschalten|ton aus|stumm schalten/ton an|stummschaltung aufheben|ton einschalten;vollbild/vollbild beenden|vollbildmodus beenden;vergrößern|hineinzoomen/verkleinern|herauszoomen;auswählen|ausgewählt/abwählen|auswahl aufheben|abgewählt;aktivieren/deaktivieren;sperren/entsperren;aufsteigend|aufsteigenden/absteigend|absteigenden;rückgängig|rückgänging/wiederholen|wiederherstellen;hinzufügen/entfernen|löschen;dunkel/hell;erhöhen/verringern",
pt:"abrir/fechar;mostrar|exibir/ocultar|esconder;expandir/recolher|contrair|colapso|colapsar;próxima|próximo|seguinte|avançar/anterior|voltar;reproduzir|tocar|continuar/pausa|pausar|parar;silenciar|sem som|mudo/ativar som|com som|ativar o som;tela cheia|ecrã inteiro/sair da tela cheia|sair do ecrã inteiro|tela normal;ampliar|aumentar zoom/reduzir|diminuir zoom;selecionar|selecione|selecionados|selecionada/desmarcar|desselecionar|desmarcados|desmarcada;ativar|habilitar/desativar|desabilitar;bloquear/desbloquear;crescente|ascendente/decrescente|descendente;desfazer/refazer;adicionar/remover|excluir;escuro/claro;aumentar/diminuir",
it:"apri|aprire/chiudi|chiudere;mostra|visualizza/nascondi;espandi/comprimi|riduci;successivo|successiva|avanti|prossimo|prossima|seguente/precedente|indietro;riproduci|avvia/pausa|ferma;disattiva audio|disattiva l audio/attiva l audio|attiva audio;schermo intero/esci da schermo intero|esci dallo schermo intero|chiudi schermo intero;ingrandisci/rimpicciolisci|riduci;seleziona/deseleziona;attiva|abilita/disattiva|disabilita;blocca/sblocca;crescente|ascendente/decrescente|discendente;annulla/ripeti;aggiungi/rimuovi|elimina;scuro/chiaro;aumenta/diminuisci",
nl:"openen|open/sluiten;tonen|weergeven|toon|zien/verbergen|verberg;uitklappen|uitvouwen|uitbreiden|uitgeklapt/inklappen|samenvouwen|instorten|ingeklapt;volgende|verder|volgend/vorige|terug|vorig;afspelen|hervatten/pauze|pauzeren|stoppen;dempen/dempen opheffen|dempen uit;volledig scherm/volledig scherm verlaten|volledig scherm uit;inzoomen|zoom in/uitzoomen|zoom uit;selecteren|selecteer|geselecteerd/deselecteren|deselecteer|gedeselecteerd;inschakelen/uitschakelen;vergrendelen/ontgrendelen;oplopend/aflopend;ongedaan maken|herstel/opnieuw;toevoegen/verwijderen;donker/licht;verhogen/verlagen",
zh:"打开|开启|開啟/关闭|關閉;显示|顯示/隐藏|隱藏;展开|展開/折叠|收起|摺疊;下一|下一个|下個|下页|下月|下年|下个月|后一年/上一|上一个|上個|上页|上月|上年|上个月|前一年;播放|继续/暂停|暫停|停止;静音|靜音/取消静音|取消靜音|开启音效;全屏|全螢幕/退出全屏|離開全螢幕;放大/缩小|縮小;选择|选择全部|選擇|全选/取消选择|取消全选|取消選擇;启用|啟用/禁用|停用;锁定/解锁;升序/降序;撤销|撤消/重做;添加|新增/删除|移除;深色/浅色;增加/减少",
ja:"開く/閉じる;表示/非表示|隠す;展開/折りたたむ|折り畳む|折りたたみ;次の|次へ|次|翌月|翌年|後の/前の|前へ|前|先月|前年|前月;再生/一時停止|停止;ミュート/ミュート解除|サウンドをオン;全画面|フルスクリーン/全画面解除|フルスクリーンを終了|フルスクリーン以外;拡大|ズームイン/縮小|ズームアウト;選択/選択解除|選択を解除|未選択;有効/無効;ロック/ロック解除|アンロック|ロックを解除;昇順/降順;元に戻す/やり直す|やり直し;追加/削除;ダーク/ライト;増加/減少",
hi:"खोलें|खोलना/बंद करें;दिखाएँ|दिखाएं|दिखाए/छिपाएँ|छुपाएं|छिपाएं;विस्तार करें|विस्तारित/संक्षिप्त करें|समेटें|संकुचित;अगला|अगली|आगे|आगामी|अगले/पिछला|पिछली|पीछे|पिछले;चलाएँ|चलाएं/रोकें|विराम;म्यूट करें/अनम्यूट करें;पूर्ण स्क्रीन/पूर्ण स्क्रीन से बाहर निकलें;ज़ूम इन/ज़ूम आउट;चुनें|चुने गए|चुनना|चुनी गई/चयन हटाएं|अचयनित|चयन रद्द|चुनी नहीं गई;सक्षम करें/अक्षम करें;लॉक/अनलॉक;आरोही/अवरोही;पूर्ववत करें/फिर से करें|पुन: करें;जोड़ें/हटाएं;गहरा/हल्का;बढ़ाएँ|बढ़ाएं/घटाएँ|घटाएं"
};
const clean=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/[’']/g," ").replace(/[.,!?…:。()_-]/g," ").replace(/\s+/g," ").trim();
const tables=new Map(Object.entries(phrases).map(([lang,row])=>[lang,row.split(";").flatMap((pair,i)=>
  pair.split("/").flatMap((side,j)=>side.split("|").map(word=>({family:families[i],value:j===0,word:clean(word)}))))
  .sort((a,b)=>b.word.length-a.word.length)]));
export function parseAction(raw:string,locale:string,family?:Family):{family:Family;value:boolean;word:string}|undefined{
 const lang=locale.toLowerCase().split(/[-_]/)[0], table=tables.get(lang);
 if(!table || /[/|;&]/.test(raw))return;
 const s=clean(raw);
 if((lang==="es" && / (y|o) /.test(" "+s+" ")) || / (and|or|et|ou|oder|und|e|of|en dan|または|或) /.test(" "+s+" ")||/(?:^| )(?:not|no|nicht|ne|pas|não|non|niet|never|toggle|don t)(?: |$)/.test(s))return;
 // Suppress shorter cues only where the longer phrase actually occurs.
 // An unrelated occurrence elsewhere in the string still counts.
 const compact = lang==="zh" || lang==="ja";
 let rest = compact ? s : " "+s+" ";
 const distinct: typeof table = [];
 for (const cue of table) {
   const phrase = compact ? cue.word : " "+cue.word+" ";
   if (!rest.includes(phrase)) continue;
   distinct.push(...table.filter(other=>other.word===cue.word));
   rest = rest.replaceAll(phrase," # ");
 }
 // Prefer the sort direction over introductory "activate" instructions.
 const sort=distinct.filter(h=>h.family==="sorted");
 const eligible=family?distinct.filter(h=>h.family===family):sort.length?sort:distinct;
 if(!distinct.length && lang!=="en" && /^[a-z0-9 {}.]+$/i.test(s))return parseAction(raw,"en",family);
 if(!eligible.length || eligible.some(h=>h.family!==eligible[0].family||h.value!==eligible[0].value))return;
 return eligible[0];
}
export type Context = {family:Family;before:boolean;after?:boolean;mode:"action"|"stable"};
export function localized(expected:string,reported:string,locale:string,ctx?:Context){
 if(ctx?.mode==="stable")return "unknown";
 const a=parseAction(expected,locale,ctx?.family), b=parseAction(reported,locale,ctx?.family);
 if(!b)return "unknown";
 if(ctx)return b.value===ctx.before?"opposite":"aligned";
 if(!a||a.family!==b.family)return "unknown";
 return a.value===b.value?"aligned":"opposite";
}
