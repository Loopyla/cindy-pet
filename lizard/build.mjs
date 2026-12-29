// Joins src/NN-*.js in order into one scope (the engine shares it), minifies it and writes the pages in plugin/.
// Run it from the repository root after npm ci: node lizard/build.mjs
import fs from 'fs';import path from 'path';import { fileURLToPath } from 'url';import { transform } from 'esbuild';
const here=path.dirname(fileURLToPath(import.meta.url)), src=path.join(here,'src'), out=path.join(here,'plugin');
const read=f=>fs.readFileSync(path.join(src,f),'utf8'), write=(f,s)=>{fs.writeFileSync(path.join(out,f),s);console.log(f,Buffer.byteLength(s));};
const minify=async(code,loader='js')=>(await transform(code,{loader,minify:true,...(loader==='js'?{format:'esm'}:{}),target:'es2022',legalComments:'none'})).code.trim();
const inline=(template,code,css='')=>read(template).replace('/*STYLE*/',()=>css).replace('/*SCRIPT*/',()=>code.replace(/<\/script/g,'<\\/script'));
const parts=fs.readdirSync(src).filter(f=>/^\d\d-.*\.js$/.test(f)).sort(), join=list=>list.map(read).join('\n');
const isolated=code=>'"use strict";(()=>{'+code+'\n})()';
const credit='/* Little Lizard. Derived in part from Cindy Pet 0.4.0, Copyright 2026 X.D. Network Inc., Apache-2.0, modified. See NOTICE. */\n';
write('pet.html',inline('pet.template.html',await minify(join(parts))));
const css=await minify(read('wardrobe.css'),'css'), drawing=parts.filter(f=>!/^(00|20|90)/.test(f));
write('settings.css',css);
write('settings.html',read('settings.template.html').trim());
write('settings.js',credit+await minify(isolated(join([...drawing,'wardrobe.js','settings-start.js']))));
write('wardrobe.html',inline('wardrobe.template.html',await minify(join([...parts.filter(f=>!/^90/.test(f)),'wardrobe.js','wardrobe-start.js'])),css));
write('main.js',credit+await minify(isolated(join(['10-perch.js','15-profile.js','main.js']))));
