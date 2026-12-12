for(const name of ['app','frame']){
 const result=await Bun.build({entrypoints:[`src/${name}.js`],outdir:'.',target:'browser',format:'iife',minify:true});
 if(!result.success)throw new AggregateError(result.logs,'Build failed');
 console.log(`${name}.js ${result.outputs[0].size} bytes`);
}
