import {getPayload} from 'payload';
import config from '../src/payload.config';
const p=await getPayload({config});
for(const [name,slug] of [['Toner cartridges','toner-cartridges'],['Drum units','drum-units'],['Spare parts','spare-parts']]){if(!(await p.find({collection:'categories',where:{slug:{equals:slug}}})).totalDocs)await p.create({collection:'categories',data:{name,slug}})}
const category=(await p.find({collection:'categories',where:{slug:{equals:'toner-cartridges'}}})).docs[0];
for(const model of ['Q2612A','CC388A','W1110A','CRG-925','CRG-337','TN2365-TN660']){const slug=model.toLowerCase();if(!(await p.find({collection:'products',where:{slug:{equals:slug}}})).totalDocs)await p.create({collection:'products',draft:true,data:{name:model,slug,category:category.id,aliases:model==='Q2612A'?'12A, Q2612A':model,developmentExample:true,featured:true,description:'Development example. Compatibility, specifications and product photography require owner verification.',_status:'draft'}})}
console.log('Draft examples created. Publish only approved data through /admin.');
process.exit(0);
