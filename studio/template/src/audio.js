function pulse(t){return project.beats.reduce((v,b)=>b<=t?Math.max(v,1-(t-b)*5):v,0)}
