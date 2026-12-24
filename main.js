s=require('fs').readFileSync(0)+'';
if(s){
 s=s.replace(/\n$/,'');
 a=s.split`\n`;
 for(i=0;i<a.length;i++)a[i]=[...a[i]].reverse().join``;
 console.log(a.join`\n`);
}
