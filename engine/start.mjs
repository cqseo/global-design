// Initialize a private project run. Never creates a public repo or fetches a target.
import {mkdirSync,mkdtempSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {states} from './evidence.mjs';
const template=name=>readFileSync(new URL('../templates/'+name,import.meta.url),'utf8');

export function intake(brief,mode='',type=''){
  if(typeof brief!=='string'||!brief.trim())throw Error('Provide an idea, existing URL or explicit audit request.');
  brief=brief.trim();
  const url=brief.match(/https?:\/\/[^\s，。；（）【】“”<>]+/i)?.[0].replace(/[),.，。]+$/,'');
  // A URL can be an inspiration link. Only route on the surrounding request.
  const request=brief.replace(/https?:\/\/[^\s，。；（）【】“”<>]+/ig,' ');
  const restricted=/(?:只|仅)(?:想|需要|要)?(?:你)?(?:帮我|给我)?(?:做)?(?:分析|审查|审计|评价|点评|诊断|评估|检查|看(?:一下)?哪里)|只看看|仅限审查|只读|read[- ]only|audit[- ]only/i.test(request);
  const noEdit=/不(?:要|用|许)?(?:修改|改动|动代码|改代码|写代码|做实现|改站|实施|开发|动文件)(?!原站|线上|老站)|别(?:改动|写代码|修改|改代码)|do not (?:edit|modify|code)|no (?:edits|code changes)/i.test(request);
  const designRequest=/(?:先|只|仅|暂时).{0,16}(?:方案|方向|设计稿|线框|草图|小样)|(?:design|wireframes?|concepts?|proposals?)[ -]only/i.test(request);
  const continueBuild=/(?:然后|接着|再|并|直接).{0,6}(?:落地|实现|实施|写代码|做出来|开发)/i.test(request);
  const plan_only=designRequest&&(!continueBuild||noEdit||/(?:确认|选好|同意|点头)后?再/.test(request));
  const upgrade=/改版|重做老站|升级旧站|重新设计|只改|改好|重做.{0,6}(?:中段|中部|底部|页尾|尾部|顶部|首屏|导航)|redesign|rebuild|upgrade/i.test(request);
  const fresh=/新建|从零|新做|build a new|create a new|(?:参考|借鉴|inspired by).*(?:做|建|build|create)/i.test(request);
  const inspection=/^(?:(?:请|帮我|请帮我|麻烦|先)\s*)*(?:审查|审计|诊断|分析|评估|评价|点评|看看|检查)|哪里(?:做得)?不好|有什么(?:设计)?问题|^(?:please\s+)?(?:review|critique|audit|assess|evaluate|analy[sz]e)\b/i.test(request.trim());
  const implement=upgrade||fresh||/重做|优化并实现|实施改动|帮我改|implement/i.test(request);
  const audit=restricted||mode==='audit'||(!plan_only&&(noEdit||inspection&&!implement||/只看/.test(request)));
  const intent=audit?'audit':mode||(upgrade||url&&!fresh?'upgrade':'create');
  if(!['audit','upgrade','create'].includes(intent))throw Error('Mode must be create, upgrade or audit.');
  const page_type=type||(/拼豆|工具|生成器|计算器|转换器|tool\b|converter|generator|calculator|saas/i.test(brief)?'utility':/询价|询盘|工厂|制造|外贸|包装|packag|b2b|quote/i.test(brief)?'b2b':'brand');
  if(!Object.hasOwn(states,page_type))throw Error('Type must be utility, b2b or brand.');
  return {mode:intent,page_type,target:intent==='create'?brief:url||brief,brief,workflow:'workflows/'+intent+'.md',
    required:intent==='audit'?[]:states[page_type],read_only:intent==='audit',plan_only:intent!=='audit'&&plan_only};
}
export function start(args,root=process.cwd()){
  const options={};const words=[];
  for(const arg of args){
    if(arg.startsWith('--mode='))options.mode=arg.slice(7);
    else if(arg.startsWith('--type='))options.type=arg.slice(7);
    else if(arg.startsWith('--'))throw Error('Unknown option '+arg);
    else words.push(arg);
  }
  const r=intake(words.join(' '),options.mode,options.type);
  if(r.read_only)return {...r,next:'Report observed problems, impact, evidence and proposed checks. No file or site changes.'};
  if(r.plan_only)return {...r,next:'Compare directions in the requested format. Do not create a build or change files. Stop at the requested decision.'};
  const base=resolve(root,'.global-design-runs');
  mkdirSync(base,{recursive:true,mode:0o700});
  const dir=mkdtempSync(join(base,r.mode+'-'));
  const run={...JSON.parse(template('production-run.json')),mode:r.mode,page_type:r.page_type,target:r.target,brief:r.brief};
  if(run.mode==='create'){delete run.baseline;delete run.preservation_review}
  for(const folder of ['candidate','evidence'])mkdirSync(join(dir,folder),{mode:0o700});
  writeFileSync(join(dir,'run.json'),JSON.stringify(run,null,2)+'\n',{flag:'wx',mode:0o600});
  writeFileSync(join(dir,'DESIGN.md'),template('DESIGN.md'),{flag:'wx',mode:0o600});
  return {...r,manifest:join(dir,'run.json'),next:'Read routed instructions. Verify inferred page type. Develop two comparable studies, implement the chosen path and collect real evidence.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{console.log(JSON.stringify(start(process.argv.slice(2)),null,2))}
  catch(e){console.error(e.message);process.exitCode=1}
}
