class ONNXWeightBuffer {
    constructor() {

    }
    set src(buffer){
        console.info('ONNXWeightBuffer set')
        this.buffer = buffer
        // callback
        this.onload()
    }
    onload = () => {}
    onloadeddata = () => {}
}
