enum MagpieLightCondition {
    //% block="dark"
    Dark = 1,  // SENSOR_THRESHOLD_LOW
    //% block="bright"
    Bright = 2,  // SENSOR_THRESHOLD_HIGH
}

namespace magpie {
    /**
     * Read the light level applied to the LED screen in a range from 0 (dark) to 255 (bright).
     */
    //% blockId=magpie_lightlevel block="light (lux) level"
    //% parts="lightsensor"
    //% weight=30 blockGap=8
    //% group="Light"
    export function lightLevel(): number {
        return magpie.__internal.lightLevel();
    }


    /**
     * Register an event that runs when light conditions (darker or brighter) change.
     * @param condition the condition that event triggers on
     */
    //% blockId=magpie_onlightcondition block="on light %condition"
    //% parts="lightsensor"
    //% weight=84 blockGap=12
    //% group="Light"
    export function onLightConditionChanged(condition: MagpieLightCondition, handler: () => void): void {
        magpie.__internal.onLightConditionChanged(condition, handler);
    }
}