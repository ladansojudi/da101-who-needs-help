// Package the same files for offline use, including double-click from Finder.
const fs=require('node:fs'),read=file=>fs.readFileSync(file,'utf8');
const html=read('index.html').replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+read('styles.css')+'</style>')
.replace(/<script src="logic.js(\?[^"]*)?"><\/script>/,()=>'<script>window.snapshot='+read('course.json').replaceAll('<','\\u003c')+';\n'+read('logic.js')+'</script>')
.replace(/<script src="portraits.js(\?[^"]*)?"><\/script>/,()=>'<script>'+read('portraits.js')+'</script>')
.replace(/<script src="app.js(\?[^"]*)?"><\/script>/,()=>'<script>'+read('app.js')+'</script>')
.replace(/<script src="research.js(\?[^"]*)?"><\/script>/,()=>'<script>'+read('research.js')+'</script>')
.replace(/<script src="review.js(\?[^"]*)?"><\/script>/,()=>'<script>'+read('review.js')+'</script>');
fs.writeFileSync('DA101-v2.html',html);
