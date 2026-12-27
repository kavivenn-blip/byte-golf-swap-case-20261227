f=require("fs")
n=f.readdirSync("/input")[0]
b=f.readFileSync("/input/"+n)
b=b.map(c=>(d=c|32)>96&d<123?c^32:c)
f.writeFileSync("/output/"+n.slice(0,-2)+"out",b)