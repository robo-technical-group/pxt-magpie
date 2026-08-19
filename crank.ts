namespace magpie {
    /**
     * Gets the current position of the crank.
     */
    //% blockId=magpie_crank_position block="crank position"
    //% weight=29 blockGap=8
    //% group="Extras"
    export function crankPosition(): number {
        return magpie.__internal.crankPosition();
    }
}
