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
  const explicitReadOnly=/仅(?:做)?(?:分析|审查|审计|评价|诊断|评估|检查)|只(?:做)?(?:分析|审查|审计|评价|诊断|评估|检查|看)|不(?:要|用)?(?:修改|改动|动代码|改代码)(?!原站|线上|老站)|仅限审查|read[- ]only|audit[- ]only|do not (?:edit|modify)|^只读/i.test(brief);
  const upgrade=/改版|重做老站|升级旧站|redesign|rebuild|upgrade/i.test(brief);
  const fresh=/新建|从零|新做|build a new|create a new/i.test(brief);
  const inspection=/^(?:(?:请|帮我|请帮我|麻烦|先)\s*)*(?:只读|审查|审计|诊断|分析|评估|评价|点评|看看|检查)|哪里(?:做得)?不好|有什么(?:设计)?问题|^(?:please\s+)?(?:review|critique|audit|assess|evaluate|analy[sz]e)\b/i.test(brief);
  const implement=/改版|重新设计|重做|优化并实现|实施改动|改好|帮我改|redesign|rebuild|implement/i.test(brief);
  const audit=explicitReadOnly||inspection&&!implement;
  const intent=audit?'audit':mode||(upgrade||url&&!fresh?'upgrade':'create');
  if(!['audit','upgrade','create'].includes(intent))throw Error('Mode must be create, upgrade or audit.');
  const page_type=type||(/拼豆|工具|生成器|计算器|转换器|tool\b|converter|generator|calculator|saas/i.test(brief)?'utility':/询价|询盘|工厂|制造|外贸|包装|packag|b2b|quote/i.test(brief)?'b2b':'brand');
  if(!Object.hasOwn(states,page_type))throw Error('Type must be utility, b2b or brand.');
  return {mode:intent,page_type,target:intent==='create'?brief:url||brief,brief,workflow:'workflows/'+intent+'.md',
    required:intent==='audit'?[]:states[page_type],read_only:intent==='audit'};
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
