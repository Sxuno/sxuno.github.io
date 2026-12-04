## CONCEPT 

### canvas2d

```
-> imageData 						
-> sharedArraybuffer 				
-> dipatch workerpool 				: simulate shader workgroups
-> to img blobb 					: simpler canvasmapping
-> catch saveas and reroute			: bonus on top?

```

## Notes

	// reminder for img blob creation? // let decoder = new OffscreenCanvas(width, height)
	// Aspectratio = width / height
	// width = Math.sqrt((pixelcount) * Aspectratio)
	// height = Math.sqrt((pixelcount) / Aspectratio)
>
### device feature test sample functions

#### copyExternalImageToTexture
```js
navigator.gpu?.requestAdapter().then(a => a?.requestDevice()).then(d => {
	console.log("copyExternalImageToTexture supported:", typeof d?.queue?.copyExternalImageToTexture === "function");
});
```
#### importExternalTexture
```js
navigator.gpu?.requestAdapter().then(a => a?.requestDevice()).then(d => {
console.log("importExternalTexture supported:", typeof d?.importExternalTexture === "function");
});
```
