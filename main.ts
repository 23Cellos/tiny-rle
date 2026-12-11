let f=require('fs'),n=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+n,'utf8').trim().split('\n')
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s.slice(1,+s[0]+1).map(l=>l.replace(/(.)\1*/g,(m:any,c:any)=>m.length+c)).join('\n'))
