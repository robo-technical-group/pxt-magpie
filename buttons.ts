enum MagpieButton {
    //% block="micro:bit A"
    A = 11,
    //% block="micro:bit B"
    B = 12,
    //% block="micro:bit A+B"
    AB = 13,
    //% block="micro:bit Logo"
    Logo = 14,
}

namespace magpie {
    //% fixedInstance
    //% block="micro:bit A"
    //% group="Buttons"
    export const A: controller.Button = new controller.Button(MagpieButton.A, 11)
    //% fixedInstance
    //% block="micro:bit B"
    //% group="Buttons"
    export const B: controller.Button = new controller.Button(MagpieButton.B, 12)
    //% fixedInstance
    //% block="micro:bit A+B"
    //% group="Buttons"
    export const AB: controller.Button = new controller.Button(MagpieButton.AB, 13)
    //% fixedInstance
    //% block="micro:bit Logo"
    //% group="Buttons"
    export const Logo: controller.Button = new controller.Button(MagpieButton.Logo, 14)
}
