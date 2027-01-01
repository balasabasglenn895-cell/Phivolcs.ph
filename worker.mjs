import { DurableObject } from "cloudflare:workers";
export class Reports extends DurableObject {
  async refresh() {
    const response = await fetch("https://earthquake.phivolcs.dost.gov.ph/", {
      redirect:"error", signal:AbortSignal.timeout(20000), cache:"no-store"
    });
    if (!response.ok) throw Error("PHIVOLCS HTTP "+response.status);
    const html = await response.text();
    if (!/<table\b/i.test(html) || !/\d{4}\s*-\s*\d\d?:\d\d/.test(html)) throw Error("Unexpected bulletin format");
    await this.ctx.storage.put("latest",{html,checked:Date.now()});
  }
  async read() { return this.ctx.storage.get("latest"); }
}
function reports(env) { return env.REPORTS.get(env.REPORTS.idFromName("ph")); }
export default {
  async scheduled(event,env) { await reports(env).refresh(); },
  async fetch(request,env) {
    if(new URL(request.url).pathname!=="/feed") return new Response("Missing",{status:404});
    const item=await reports(env).read();
    const headers={"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
    if(!item) return new Response("Waiting for initial check",{status:503,headers});
    headers["X-Checked"]=String(item.checked);
    return new Response(item.html,{headers});
  }
};
