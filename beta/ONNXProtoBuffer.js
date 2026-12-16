// version 0.1.0-dev

// CONCEPT : 
// 				wrap in iife 
//				rework traversal to reusable flagbased methods
// 				keep logic private
// 				export classes only

class ONNXWeightBuffer {
	constructor() {}
	set src(buffer){
		console.info('ONNXWeightBuffer set')
		let weights = new Array()
		// node traversal
		let tri = [{node : 'model', size: buffer.length}]
		let depth = tri.length
		// byte traversal
		for(let index = 0; index < buffer.length; index++) {
			let cursor = index
			// tag
			let msb = buffer[cursor] >>> 0b00000111
			let proto = (buffer[cursor] & 0b01111000) >>> 0b00000011
			let wire = buffer[cursor] & 0b00000111
			for(let offset = 1; offset <= msb; offset++) {
				cursor++
				msb += (buffer[cursor] >>> 0b00000111)
				proto += ((buffer[cursor] & 0b01111111) * (2**(4+7*(offset-1))))
			}
			cursor++
			// payload
			let size = null
			let value = null
			let end = null
			let length = msb+1
			switch(wire) {
				case 0 : {
					msb = buffer[cursor] >>> 0b00000111
					value = buffer[cursor] & 0b01111111
					for(let offset = 1; offset <= msb; offset++) {
						cursor++
						msb += (buffer[cursor] >>> 0b00000111)
						value += (buffer[cursor] & 0b01111111) * (2 ** (7 * offset))
					}
					size = msb+1
					length += size
					end = index+length-1
					break
				}
				case 2 : {
					msb = buffer[cursor] >>> 0b00000111
					value = buffer[cursor] & 0b01111111
					for(let offset = 1; offset <= msb; offset++) {
						cursor++
						msb += (buffer[cursor] >>> 0b00000111)
						value += (buffer[cursor] & 0b01111111) * (2 ** (7 * offset))
					}
					size = value
					length += msb+1+size
					end = index+length-1
					break
				}
				default : {throw Error ('byte traversal error')}
			}
			switch(tri[tri.length-1].node) {
				case 'model' :{
					switch(proto) {
						case 7 : {
							tri.push({node: 'graph', size: size})
							break
						}
						default : {
							cursor = end
							break
						}                        
					}
					break
				}
				case 'graph': {
					switch(proto) {
						case 5 : {
							tri.push({node: 'tensor', size: size})
							weights.push({name: null, data: null, format: null})
							break
						}
						default: {
							cursor = end
							break
						}
					}
					break
				}
				case 'tensor': {
					switch(proto) {
						case 2 : { // format
							weights[weights.length-1].format = value
							cursor = end
							break
						}
						case 8 : { // name
							weights[weights.length-1]['name'] = new TextDecoder().decode(buffer.subarray(index+length-size, end+1))
							cursor = end
							break
						}
						case 9 : { // weights
							weights[weights.length-1]['data'] = [index+length-size, end+1]
							cursor = end
							break
						}
						default : {
							cursor = end
							break
						}
					}
					break
				}
				default : {
					cursor = end
					break
				}
			}
			if(depth < tri.length) {
				for(let i = 0; i < depth; i++) {
					tri[i].size -= (length - size)
				}
				depth++
			} else {
				for(let i = tri.length-1; i >= 0; i--) {
					tri[i].size -= length
					if(tri[i].size === 0 && i !== 0) {
						tri.pop()
						depth--
					}
				}
			}
			index = cursor
		}
		// data construction // output sharedarraybuffer???
		for(let i = 0; i < weights.length; i++) {    
			let ns = weights[i].name.split('.')
			let type = ns[ns.length-1]
			let fnID = ns[ns.length-2]
			let name = (ns.slice(0, ns.length-2)).join('')
			this[name] = this[name] || new Object()
			this[name][fnID] = this[name][fnID] || new Object()
			if (weights[i].format === 1) {
				this[name][fnID][type] = buffer.slice(weights[i].data[0], weights[i].data[1])
				this[name][fnID][type] = new Float32Array(this[name][fnID][type].buffer, 0, this[name][fnID][type].length / 4)
			}            
		}
		// callback
		this.onload()
	}
	onload = () => {}
	onloadeddata = () => {}
}
// concept :: output prototree nested && prototree flat? && value start end?
class ONNXViewBuffer {}