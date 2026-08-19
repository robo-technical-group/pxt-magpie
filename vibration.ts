namespace magpie {
    /**
     * Vibrates the controller for the given duration (in milli seconds)
     * @param millis 
     */
    //% blockId=magpie_vibrate block="vibrate $millis ms"
    //% millis.shadow=timePicker
    //% group="Extras"
    export function vibrate(millis: number) {
        magpie.__internal.vibrate(millis);
    }
}