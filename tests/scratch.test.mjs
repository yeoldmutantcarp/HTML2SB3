import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {buildProject,validateProject,makeSvg} from '../src/scratch.js';
const md5=s=>createHash('md5').update(s).digest('hex');
test('creates stage and sprite with linked costume',async()=>{const {project,assets}=await buildProject([{name:'Hello',text:'Hello Scratch',width:150,height:42,x:10,y:20,clickable:true}],{md5,background:'#eeeeff'});assert.equal(project.targets.length,2);assert.equal(project.targets[0].isStage,true);assert.ok(assets.has(project.targets[1].costumes[0].md5ext));assert.equal(validateProject(project,assets).valid,true)});
test('click event is linked to a say block',async()=>{const {project,assets}=await buildProject([{text:'Tap',clickable:true}],{md5});const blocks=project.targets[1].blocks;const hat=Object.values(blocks).find(b=>b.opcode==='event_whenthisspriteclicked');assert.ok(hat.topLevel);assert.equal(blocks[hat.next].opcode,'looks_say');assert.equal(validateProject(project,assets).valid,true)});
test('validator detects missing assets',async()=>{const {project}=await buildProject([{text:'Missing'}],{md5});assert.match(validateProject(project,new Map()).errors.join(' '),/Missing costume asset/)});
test('SVG text is escaped',()=>{const svg=makeSvg({text:'<script>alert(1)</script>',width:180,height:60});assert.ok(svg.includes('&lt;script&gt;'));assert.ok(!svg.includes('<script>'))});
