namespace magpie {
    /**
     * Shows a color pulse
     * @param rgb RGB color of the LED
     */
    //% blockId="magpie_lightpulse" block="start light pulse %rgb=colorNumberPicker|for %duration=timePicker|ms"
    //% weight=80 blockGap=8
    //% group="Light"
    export function startLightPulse(rgb: number, duration: number) {
        magpie.__internal.startLightPulse(rgb, duration);
    }
}