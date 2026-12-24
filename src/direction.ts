/** English imperative contrasts. Unknown and multi-action strings abstain. */
const axes = [
 ["upvote|vote up","downvote|vote down"],
 ["zoom in|magnify|enlarge","zoom out|shrink"],
 ["next|forward|advance|skip ahead","previous|prior|back|go back|rewind"],
 ["play|resume|start playback|start","pause|stop playback|stop"],
 ["mute|turn sound off|turn audio off","unmute|turn sound on|turn audio on"],
 ["save|keep","discard"],
 ["delete|remove","add|insert|create|put in"],
 ["close|dismiss|exit","open|launch"],
 ["expand|unfold","collapse|fold"],
 ["show|reveal|display","hide|conceal"],
 ["enable|activate","disable|deactivate"],
 ["increase|increment|raise","decrease|decrement|lower"],
 ["lock","unlock"],["undo","redo"],["check","uncheck"],
 ["select","deselect|unselect"],["pin","unpin"],["like","unlike"],
 ["subscribe","unsubscribe"],["follow","unfollow"],["sign in|log in","sign out|log out"],
 ["enter fullscreen|enter full screen","exit fullscreen|exit full screen"],
 ["turn on|switch on","turn off|switch off"],
 ["upload","download"],["sort ascending","sort descending"],
 ["move up","move down"],["move left","move right"]
];
const cues = axes.flatMap(([pos,neg],i) => [pos,neg].flatMap((s,j) =>
  s.split("|").map(word => ({word,axis:i+1,sign:j ? -1 : 1}))))
  .sort((a,b)=>b.word.length-a.word.length);
function parse(s:string) {
  let text=s.normalize("NFKC").toLowerCase().replace(/’/g,"'").replace(/[.!?]+$/g,"")
    .trim().replace(/\s+/g," ").replace(/^(?:click to |tap to |please )/,"");
  if (/(?:[/|;&]|\b(?:and|or|then|toggle|instead|except|unless|but)\b)/.test(text)) return;
  const neg=/^(?:do not |don't |never |not )/.test(text);
  text=text.replace(/^(?:do not |don't |never |not )/,"");
  if (/\b(?:not|never|don't|without)\b/.test(text)) return;
  // Compare navigation direction even when the primary verb is shared.
  text=text.replace(/^(?:show|view|go to|navigate to|jump to|move to|display) (?:the )?(?=(?:previous|next|prior)\b)/,"");
  const hit=cues.find(({word})=>text===word || text.startsWith(word+" "));
  if(!hit)return;
  const tail=text.slice(hit.word.length).trim();
  if(cues.some(({word})=>tail===word || tail.startsWith(word+" ")))return;
  return {axis:hit.axis,sign:hit.sign*(neg?-1:1),negative:neg};
}
export function direction(expected:string,reported:string) {
  const a=parse(expected), b=parse(reported);
  if(!a || !b || a.axis!==b.axis)return "unknown";
  if(a.sign!==b.sign)return "opposite";
  return a.negative || b.negative ? "unknown" : "aligned";
}
