import {it,expect} from "vitest";
import {verifyIntent} from "../src/intent.js";
const reference={uniqueClassAtBaseline:true,tag:"button",cls:"tool save",name:"Save",shape:"old"};
const c={...reference,cls:"save tool",shape:"new",action:true};
const request={gate:"pass",reference,candidates:[c]};
it("matches a new icon with class order reversed",()=>expect(verifyIntent(request).decision).toBe("accept"));
it.each(["review_required","not_evaluated","fail"])("respects %s",gate=>
  expect(verifyIntent({...request,gate}).decision).not.toBe("accept"));
it.each([[],[c,c],[{...c,role:"link"}],[{...c,cls:"tool"}]].map(candidates=>({candidates})))("defers weak matches %j",({candidates})=>{
  expect(verifyIntent({...request,candidates}).match).toBeNull();
});
it("keeps missing action unresolved",()=>expect(verifyIntent({...request,candidates:[reference]}).decision).toBe("review"));
it("rejects a blocked action",()=>expect(verifyIntent({...request,candidates:[{...c,action:false}]}).decision).toBe("reject"));
it("does not infer authorization from cosine",()=>expect(verifyIntent({...request,candidates:[{...c,name:"Update this file",similarity:1}]}).decision).toBe("review"));
it("checks conflicting names",()=>expect(verifyIntent({...request,conflicts:["delete"],candidates:[{...c,name:"Delete"}]}).decision).toBe("reject"));
it("requires evidence",()=>expect(()=>verifyIntent({})).toThrow());
import {direction} from "../src/direction.js";
it.each([["Zoom in","Zoom out"],["Mute audio","Unmute sound"],["Open menu","Close menu"],["Remove item","Add item"],["Play","Pause"],["Delete file","Do not delete file"],["Show","Hide"]])("distinguishes %s from %s",(a,b)=>{
  expect(direction(a,b)).toBe("opposite");
  expect(direction(b,a)).toBe("opposite");
  expect(verifyIntent({gate:"pass",reference:{...reference,name:a},candidates:[{...c,name:b,similarity:1}]}).decision).toBe("reject");
});
it.each(["Show or hide","Toggle password","Never not show","Show/hide password","Show and close","Showcase"])("abstains for %s",s=>expect(direction("Hide",s)).toBe("unknown"));
it("requires baseline uniqueness for class fallback",()=>expect(verifyIntent({...request,reference:{...reference,uniqueClassAtBaseline:false}}).match).toBeNull());
