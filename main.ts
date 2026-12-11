f=require('fs'),d='/input/',i=f.readdirSync(d)[0],f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync(d+i)+'').replace(/^.*\n|([A-Z])\1*/g,(m,c)=>m.length+c||''))
//
