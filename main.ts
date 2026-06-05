let gedrukt = 0
let strip = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
basic.forever(function () {
    if (gedrukt == 0) {
        if (pins.digitalReadPin(DigitalPin.P1) == 1) {
            gedrukt = 1
            strip.showColor(neopixel.colors(NeoPixelColors.Red))
        }
        if (pins.digitalReadPin(DigitalPin.P2) == 1) {
            gedrukt = 1
            strip.showColor(neopixel.colors(NeoPixelColors.Blue))
        }
        if (pins.digitalReadPin(DigitalPin.P5) == 1) {
            gedrukt = 1
            strip.showColor(neopixel.colors(NeoPixelColors.Green))
        }
    }
})
basic.forever(function () {
    if (input.logoIsPressed()) {
        gedrukt = 0
        strip.clear()
        strip.show()
    }
})
