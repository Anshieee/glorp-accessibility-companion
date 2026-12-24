import {it,expect} from "vitest";
import {localized} from "../src/localized.js";
import {verifyIntent} from "../src/intent.js";
it.each([["es","Cerrar Booklet","Abrir Booklet"],["hi","पासवर्ड दिखाएं","पासवर्ड छिपाएं"],["de","Menü schließen","Menü öffnen"],["zh","静音","取消静音"],["ja","再生","一時停止"],["fr","Page précédente","Page suivante"],["pt","Ocultar","Mostrar"],["nl","Inzoomen","Uitzoomen"],["it","Apri","Chiudi"],["en","Next","Previous"]])("%s signed pairs",(l,a,b)=>{
 expect(localized(a,b,l)).toBe("opposite");
 expect(localized(b,a,l)).toBe("opposite");
 expect(localized(a,a,l)).toBe("aligned");
});
const base={name:"Mute",tag:"button",shape:"x",cls:"a",action:true};
const run=(mode:string,name:string,after?:boolean,gate="pass")=>verifyIntent({gate,reference:base,candidates:[{...base,name}],context:{mode,before:true,after,family:"muted"}});
it("separates stable and changing labels",()=>{
 expect(run("stable","Mute",false).decision).toBe("accept");
 expect(run("action","Mute",false).decision).toBe("review");
 expect(run("action","Mute audio",false).decision).toBe("reject");
 expect(run("stable","Unmute",false).decision).toBe("review");
 expect(run("stable","Mute",true).decision).toBe("reject");
 expect(run("stable","Mute").decision).toBe("review");
 expect(run("stable","Mute",false,"review_required").decision).toBe("review");
});
it("abstains on mixed and unsupported cues",()=>{
 expect(localized("abrir","abrir o cerrar","es")).toBe("unknown");
 expect(localized("abrir","cerrar","zz")).toBe("unknown");
});
it.each(["会話をアンロック","データベースのロックを解除","ロック解除"])("parses unlock forms %s",word=>{
 expect(localized("ロック",word,"ja-JP")).toBe("opposite");
 expect(localized("",word,"ja",{before:true,mode:"action",family:"locked"})).toBe("aligned");
});
it("does not drop a separate opposite cue",()=>{
 expect(localized("ロック","ロック アンロック","ja")).toBe("unknown");
});
it.each([["es","Desactivar el sonido","Activar el sonido"],["it","Disattiva l’audio","Attiva l’audio"],["pt-BR","Mudo","Ativar o som"]])("understands localized audio labels in %s",(locale,a,b)=>{
 expect(localized(a,b,locale,{family:"muted",mode:"action",before:true})).toBe("aligned");
 expect(localized(b,a,locale,{family:"muted",mode:"action",before:true})).toBe("opposite");
});
it.each([["es","Reducir"],["it","Riduci"]])("disambiguates reduction using %s context",(lang,word)=>{
 for(const family of ["zoom","expanded"] as const)
   expect(localized("",word,lang,{mode:"action",family,before:true})).toBe("aligned");
});
