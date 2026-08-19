const enum MagpieTemperatureUnit {
    //% block="°C"
    Celsius = 0,
    //% block="°F"
    Fahrenheit = 1,
}


namespace magpie {
    /**
     * Get the temperature in Celsius or Fahrenheit degrees.
     */
    //% blockId=magpie_temperature block="temperature in %unit"
    //% parts="thermometer"
    //% weight=26
    //% group="Thermometer"
    //% unit.defl=MagpieTemperatureUnit.Fahrenheit
    export function temperature(unit: MagpieTemperatureUnit): number {
        return magpie.__internal.temperature(unit);
    }
}