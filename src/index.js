import fs from 'node:fs/promises';
import path from 'node:path';
const file=path.resolve('data/tasks.json'); await fs.mkdir(path.dirname(file),{recursive:true});
async function load(){try{return JSON.parse(await fs.readFile(file,'utf8'));}catch{return [];}}
async function save(x){await fs.writeFile(file,JSON.stringify(x,null,2));}
const [cmd,...a]=process.argv.slice(2); const rows=await load();
if(cmd==='add'){
 const [project,task]=a; if(!project||!task){console.log('Usage: add <project> <task>');process.exit(1);}
 rows.push({id:rows.length?Math.max(...rows.map(x=>x.id))+1:1,project,task,status:'todo',createdAt:new Date().toISOString()});
 await save(rows); console.log('Task added.');
}else if(cmd==='done'){
 const id=Number(a[0]), item=rows.find(x=>x.id===id); if(!item){console.log('Task ID not found.');process.exit(1);}
 item.status='done'; item.completedAt=new Date().toISOString(); await save(rows); console.log('Marked complete.');
}else if(cmd==='list'){
 console.table(rows.map(({id,project,task,status})=>({id,project,task,status})));
}else console.log('Commands: add <project> <task> | done <id> | list');
